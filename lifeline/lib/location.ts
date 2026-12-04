import type { Location } from "./types";

export const INDIAN_LOCATION_COORDINATES: Record<string, { lat: number; lng: number; label: string }> = {
  // Kerala Hubs & Hospitals
  kerala: { lat: 10.0519, lng: 76.2690, label: "Kochi, Kerala, India" },
  kochi: { lat: 9.9312, lng: 76.2673, label: "Kochi, Kerala, India" },
  cochin: { lat: 9.9312, lng: 76.2673, label: "Kochi, Kerala, India" },
  ernakulam: { lat: 9.9816, lng: 76.2999, label: "Ernakulam, Kochi, Kerala" },
  trivandrum: { lat: 8.5241, lng: 76.9366, label: "Thiruvananthapuram, Kerala, India" },
  thiruvananthapuram: { lat: 8.5241, lng: 76.9366, label: "Thiruvananthapuram, Kerala, India" },
  calicut: { lat: 11.2588, lng: 75.7804, label: "Kozhikode, Kerala, India" },
  kozhikode: { lat: 11.2588, lng: 75.7804, label: "Kozhikode, Kerala, India" },
  thrissur: { lat: 10.5276, lng: 76.2144, label: "Thrissur, Kerala, India" },
  aster: { lat: 10.0519, lng: 76.2690, label: "Aster Medcity, Kochi, Kerala" },
  amrita: { lat: 10.0326, lng: 76.2977, label: "Amrita Hospital (AIMS), Kochi, Kerala" },
  "medical college": { lat: 8.5241, lng: 76.9366, label: "Govt Medical College, Thiruvananthapuram" },

  // Delhi-NCR Hubs & Hospitals
  delhi: { lat: 28.6139, lng: 77.2090, label: "New Delhi, Delhi, India" },
  "new delhi": { lat: 28.6139, lng: 77.2090, label: "New Delhi, Delhi, India" },
  aiims: { lat: 28.5672, lng: 77.2100, label: "AIIMS Trauma Centre, New Delhi" },
  safdarjung: { lat: 28.5700, lng: 77.2070, label: "Safdarjung Hospital, New Delhi" },
  saket: { lat: 28.5280, lng: 77.2140, label: "Saket, South Delhi" },
  max: { lat: 28.5280, lng: 77.2140, label: "Max Super Speciality Hospital, Saket, Delhi" },
  apollo: { lat: 28.5390, lng: 77.2840, label: "Indraprastha Apollo Hospital, Delhi" },
  fortis: { lat: 28.6186, lng: 77.3725, label: "Fortis Hospital, Sector 62, Noida" },
  noida: { lat: 28.5355, lng: 77.3910, label: "Noida, Uttar Pradesh, India" },
  gurugram: { lat: 28.4595, lng: 77.0266, label: "Gurugram, Haryana, India" },
  gurgaon: { lat: 28.4595, lng: 77.0266, label: "Gurugram, Haryana, India" },
  rohini: { lat: 28.7041, lng: 77.1025, label: "Rohini, North West Delhi" },
  dwarka: { lat: 28.5921, lng: 77.0460, label: "Dwarka, South West Delhi" },
  "connaught place": { lat: 28.6304, lng: 77.2177, label: "Connaught Place, Central Delhi" },
  "lajpat nagar": { lat: 28.5677, lng: 77.2433, label: "Lajpat Nagar, South Delhi" },
  panipat: { lat: 29.3909, lng: 76.9635, label: "Panipat, Haryana, India" },
  sonipat: { lat: 28.9950, lng: 77.0150, label: "Sonipat, Haryana, India" },
  karnal: { lat: 29.6857, lng: 76.9905, label: "Karnal, Haryana, India" },
  rohtak: { lat: 28.8955, lng: 76.6066, label: "Rohtak, Haryana, India" },

  // Mumbai & Maharashtra
  mumbai: { lat: 19.0760, lng: 72.8777, label: "Mumbai, Maharashtra, India" },
  bombay: { lat: 19.0760, lng: 72.8777, label: "Mumbai, Maharashtra, India" },
  lilavati: { lat: 19.0519, lng: 72.8291, label: "Lilavati Hospital, Bandra, Mumbai" },
  bandra: { lat: 19.0596, lng: 72.8295, label: "Bandra West, Mumbai" },
  parel: { lat: 19.0028, lng: 72.8423, label: "Parel, Mumbai" },
  kem: { lat: 19.0028, lng: 72.8423, label: "KEM Hospital, Parel, Mumbai" },
  pune: { lat: 18.5204, lng: 73.8567, label: "Pune, Maharashtra, India" },
  nagpur: { lat: 21.1458, lng: 79.0882, label: "Nagpur, Maharashtra, India" },

  // Bengaluru & Karnataka
  bengaluru: { lat: 12.9716, lng: 77.5946, label: "Bengaluru, Karnataka, India" },
  bangalore: { lat: 12.9716, lng: 77.5946, label: "Bengaluru, Karnataka, India" },
  manipal: { lat: 12.9592, lng: 77.6499, label: "Manipal Hospital, HAL Airport Rd, Bengaluru" },
  indiranagar: { lat: 12.9716, lng: 77.5946, label: "Indiranagar, Bengaluru" },
  koramangala: { lat: 12.9279, lng: 77.6271, label: "Koramangala, Bengaluru" },
  mysuru: { lat: 12.2958, lng: 76.6394, label: "Mysuru, Karnataka, India" },

  // Chennai & Tamil Nadu
  chennai: { lat: 13.0827, lng: 80.2707, label: "Chennai, Tamil Nadu, India" },
  madras: { lat: 13.0827, lng: 80.2707, label: "Chennai, Tamil Nadu, India" },
  coimbatore: { lat: 11.0168, lng: 76.9558, label: "Coimbatore, Tamil Nadu, India" },

  // Hyderabad & Telangana
  hyderabad: { lat: 17.3850, lng: 78.4867, label: "Hyderabad, Telangana, India" },
  secunderabad: { lat: 17.4399, lng: 78.4983, label: "Secunderabad, Telangana, India" },

  // Kolkata & West Bengal
  kolkata: { lat: 22.5726, lng: 88.3639, label: "Kolkata, West Bengal, India" },
  calcutta: { lat: 22.5726, lng: 88.3639, label: "Kolkata, West Bengal, India" },

  // Other Major Cities
  jaipur: { lat: 26.9124, lng: 75.7873, label: "Jaipur, Rajasthan, India" },
  lucknow: { lat: 26.8467, lng: 80.9462, label: "Lucknow, Uttar Pradesh, India" },
  ahmedabad: { lat: 23.0225, lng: 72.5714, label: "Ahmedabad, Gujarat, India" },
  chandigarh: { lat: 30.7333, lng: 76.7794, label: "Chandigarh, India" },
  patna: { lat: 25.5941, lng: 85.1376, label: "Patna, Bihar, India" },
  bhopal: { lat: 23.2599, lng: 77.4126, label: "Bhopal, Madhya Pradesh, India" },
};

export async function resolveLocation(query: string, fallback?: Location): Promise<Location> {
  const defaultLoc: Location = fallback || {
    lat: 28.6139,
    lng: 77.2090,
    label: "New Delhi, India",
  };

  const text = (query || "").trim();
  if (!text) return defaultLoc;

  const lower = text.toLowerCase();

  // 1. Fast Dictionary Lookup (<1ms)
  for (const [key, coords] of Object.entries(INDIAN_LOCATION_COORDINATES)) {
    if (lower.includes(key)) {
      return {
        lat: coords.lat,
        lng: coords.lng,
        label: text.length > 3 ? text : coords.label,
      };
    }
  }

  // 2. OpenStreetMap Nominatim Live Geocoding
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(text + ", India")}&limit=1`
    );
    const data = await res.json();
    if (data && data.length > 0) {
      return {
        label: data[0].display_name.split(",").slice(0, 3).join(","),
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };
    }
  } catch {}

  return {
    lat: defaultLoc.lat,
    lng: defaultLoc.lng,
    label: text,
  };
}
