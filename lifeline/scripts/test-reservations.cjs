// Run on a disposable PostgreSQL database with the schema and migration applied.
// Install pg in the test environment and set DATABASE_URL to that database.
const { Client } = require("pg");
const { randomUUID } = require("node:crypto");
const assert = require("node:assert/strict");

async function test() {
  assert.ok(process.env.DATABASE_URL, "Set DATABASE_URL to a disposable database");
  const clients = [1, 2].map(() => new Client({ connectionString: process.env.DATABASE_URL }));
  const [first, second] = clients;
  const key = randomUUID();
  const batch = key + "_batch";
  const ids = ["a", "b", "c"].map(suffix => key + suffix);
  const claim = async (client, id) => (await client.query(
    "SELECT confirm_source($1,$2) AS result", [id, batch])).rows[0].result;
  try {
    await Promise.all(clients.map(client => client.connect()));
    await first.query("INSERT INTO bank_inventory VALUES ($1,$1,'Test','O-',0,0,'Test',2,(now()+interval '1 day')::text)", [batch]);
    for (const id of ids) {
      await first.query("INSERT INTO requests VALUES ($1,'Test','O-',1,'high',0,0,'Test','open',now()::text)", [id]);
    }
    await first.query("BEGIN");
    assert.equal(await claim(first, ids[0]), "bank");
    const racing = claim(second, ids[0]);
    await first.query("COMMIT");
    assert.equal(await racing, "conflict");
    const results = await Promise.all([claim(first, ids[1]), claim(second, ids[2])]);
    assert.deepEqual(results.sort(), ["bank", "conflict"]);
    assert.equal((await second.query("SELECT units_available FROM bank_inventory WHERE id=$1", [batch])).rows[0].units_available, 0);
    assert.equal((await second.query("SELECT * FROM matches WHERE source_id=$1", [batch])).rowCount, 2);
  } finally {
    await first.query("ROLLBACK").catch(() => {});
    await first.query("DELETE FROM requests WHERE id=ANY($1)", [ids]);
    await first.query("DELETE FROM bank_inventory WHERE id=$1", [batch]);
    await Promise.all(clients.map(client => client.end()));
  }
}

test().then(() => console.log("Concurrent reservation checks passed")).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
