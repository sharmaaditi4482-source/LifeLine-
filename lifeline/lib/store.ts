import { supabase } from "./supabaseClient";
import { Donor, BankInventoryUnit, BloodRequest, HospitalProfile, BloodGroup } from "./types";
import { enrichDonorWithEligibility } from "./services/donorService";

export interface RequestHistoryItem {
  id: string;
  hospitalId: string;
  hospitalName: string;
  bloodGroup: BloodGroup;
  units: number;
  timestamp: string;
}

// PostgREST caps each response. Read ordered pages so larger installations
// also include donors and batches beyond the first response.
async function readRows(table: "donors" | "bank_inventory" | "requests") {
  const rows: Record<string, any>[] = [];
  let after: string | undefined;
  for (;;) {
    let query = supabase.from(table).select("*").order("id").limit(500);
    if (after !== undefined) query = query.gt("id", after);
    const { data } = await query.throwOnError();
    if (!data?.length) return rows;
    rows.push(...data);
    after = data[data.length - 1].id;
  }
}

function donorFromRow(row: Record<string, any>): Donor {
  return enrichDonorWithEligibility({
    id: row.id,
    name: row.name,
    phone: row.phone,
    bloodGroup: row.blood_group as BloodGroup,
    location: {
      lat: Number(row.lat),
      lng: Number(row.lng),
      label: row.location_label || "Verified Location",
    },
    available: row.available ?? true,
    reliabilityScore: Number(row.reliability_score ?? 0),
    lastDonationDate: row.last_donation_date,
    totalDonations: row.total_donations ?? 0,
    isVerified: row.is_verified ?? false,
  });
}

export async function getDonors(): Promise<Donor[]> {
  return (await readRows("donors")).map(donorFromRow);
}

export async function getDonorById(id: string): Promise<Donor | null> {
  const { data } = await supabase.from("donors").select("*").eq("id", id).maybeSingle().throwOnError();
  return data ? donorFromRow(data) : null;
}

export async function addDonor(donor: Donor): Promise<Donor> {
  const donorWithDefaults: Donor = {
    ...donor,
    totalDonations: donor.totalDonations ?? 0,
    isVerified: donor.isVerified ?? false,
  };
  const enriched = enrichDonorWithEligibility(donorWithDefaults);
  await supabase.from("donors").insert({
    id: donor.id,
    name: donor.name,
    phone: donor.phone,
    blood_group: donor.bloodGroup,
    lat: donor.location.lat,
    lng: donor.location.lng,
    location_label: donor.location.label,
    available: donor.available,
    reliability_score: donor.reliabilityScore,
    last_donation_date: donor.lastDonationDate,
    total_donations: donor.totalDonations ?? 0,
    is_verified: donor.isVerified ?? false,
  }).throwOnError();
  return enriched;
}

export async function updateDonor(
  id: string,
  updates: Partial<Omit<Donor, "id">>
): Promise<Donor | null> {
  const dbUpdates: any = {};
  if (updates.available !== undefined) dbUpdates.available = updates.available;
  if (updates.lastDonationDate) dbUpdates.last_donation_date = updates.lastDonationDate;
  if (updates.name) dbUpdates.name = updates.name;
  if (updates.phone) dbUpdates.phone = updates.phone;
  if (updates.reliabilityScore !== undefined) dbUpdates.reliability_score = updates.reliabilityScore;
  if (updates.totalDonations !== undefined) dbUpdates.total_donations = updates.totalDonations;
  if (updates.isVerified !== undefined) dbUpdates.is_verified = updates.isVerified;
  if (updates.location) {
    dbUpdates.lat = updates.location.lat;
    dbUpdates.lng = updates.location.lng;
    dbUpdates.location_label = updates.location.label;
  }

  const { data } = await supabase.from("donors").update(dbUpdates).eq("id", id)
    .select("id").maybeSingle().throwOnError();
  return data ? getDonorById(id) : null;
}

/**
 * Increment total donations for a donor (called when hospital marks donation as completed)
 */
export async function incrementDonorDonations(id: string): Promise<Donor | null> {
  const donor = await getDonorById(id);
  if (!donor) return null;

  const newTotal = (donor.totalDonations ?? 0) + 1;
  const today = new Date().toISOString().split("T")[0];

  return updateDonor(id, {
    totalDonations: newTotal,
    lastDonationDate: today,
    reliabilityScore: Math.min(1.0, (donor.reliabilityScore ?? 0.85) + 0.02),
  });
}

/**
 * Verify a donor (called when hospital marks donor verified)
 */
export async function verifyDonor(id: string): Promise<Donor | null> {
  const donor = await getDonorById(id);
  if (!donor) return null;

  return updateDonor(id, {
    isVerified: true,
    reliabilityScore: Math.min(1.0, (donor.reliabilityScore ?? 0.85) + 0.05),
  });
}

export async function getBankUnits(): Promise<BankInventoryUnit[]> {
  const data = await readRows("bank_inventory");
  return data.map(row => ({
    id: row.id,
    bankId: row.bank_id || row.id,
    bankName: row.bank_name || "Regional Blood Centre",
    location: {
      lat: Number(row.lat),
      lng: Number(row.lng),
      label: row.location_label || "City Blood Bank",
    },
    bloodGroup: row.blood_group as BloodGroup,
    unitsAvailable: Number(row.units_available),
    expiryDate: row.expiry_date,
  }));
}

export async function addBankUnit(unit: BankInventoryUnit): Promise<BankInventoryUnit> {
  await supabase.from("bank_inventory").insert({
    id: unit.id,
    bank_id: unit.bankId,
    bank_name: unit.bankName,
    blood_group: unit.bloodGroup,
    lat: unit.location.lat,
    lng: unit.location.lng,
    location_label: unit.location.label,
    units_available: unit.unitsAvailable,
    expiry_date: unit.expiryDate,
  }).throwOnError();
  return unit;
}

export async function addRequest(req: BloodRequest): Promise<BloodRequest> {
  await supabase.from("requests").insert({
    id: req.id,
    hospital_name: req.hospitalName,
    blood_group: req.bloodGroup,
    units_needed: req.unitsNeeded,
    urgency: req.urgency,
    lat: req.location.lat,
    lng: req.location.lng,
    location_label: req.location.label,
    status: req.status,
    created_at: req.createdAt,
  }).throwOnError();
  return req;
}

function requestFromRow(data: Record<string, any>): BloodRequest {
  return {
    id: data.id,
    hospitalName: data.hospital_name,
    location: {
      lat: Number(data.lat),
      lng: Number(data.lng),
      label: data.location_label || "Hospital",
    },
    bloodGroup: data.blood_group as BloodGroup,
    unitsNeeded: Number(data.units_needed),
    urgency: data.urgency as any,
    status: data.status as any,
    createdAt: data.created_at,
  };
}

export async function getRequests(): Promise<BloodRequest[]> {
  const data = await readRows("requests");
  data.sort((a, b) => b.created_at.localeCompare(a.created_at));
  return data.map(requestFromRow);
}

export async function getRequestById(id: string) {
  const { data } = await supabase.from("requests").select("*").eq("id", id).maybeSingle().throwOnError();
  return data ? requestFromRow(data) : null;
}

export async function getRequestHistory(): Promise<RequestHistoryItem[]> {
  return (await getRequests()).map(request => ({
    id: request.id, hospitalName: request.hospitalName,
    hospitalId: request.hospitalName.toLowerCase().replace(/\s+/g, "_"),
    bloodGroup: request.bloodGroup, units: request.unitsNeeded, timestamp: request.createdAt,
  }));
}

export async function getHospitals(): Promise<HospitalProfile[]> {
  const hospitals = new Map<string, HospitalProfile>();
  for (const batch of await getBankUnits()) {
    const hospital = hospitals.get(batch.bankId) ?? {
      id: batch.bankId, name: batch.bankName, phone: "", location: batch.location,
      inventory: { "O-": 0, "O+": 0, "A-": 0, "A+": 0, "B-": 0, "B+": 0, "AB-": 0, "AB+": 0 },
    };
    if (Date.parse(batch.expiryDate) > Date.now()) {
      hospital.inventory[batch.bloodGroup] += batch.unitsAvailable;
    }
    hospitals.set(batch.bankId, hospital);
  }
  return [...hospitals.values()];
}
