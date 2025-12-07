require("dotenv").config();
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const User = require("../src/models/user.model");
const Demand = require("../src/models/demand.model");

const MONGO_URL = process.env.MONGO_URL;

if (!MONGO_URL) {
  console.error("MONGO_URL not set");
  process.exit(1);
}

async function run() {
  await mongoose.connect(MONGO_URL, { dbName: "gestion_db" });
  console.log("Connected to DB for seeding");

  const dbPath = path.join(__dirname, "..", "..", "db.json");
  if (!fs.existsSync(dbPath)) {
    console.error("db.json not found at project root; skipping seed");
    process.exit(0);
  }

  const raw = fs.readFileSync(dbPath, "utf8");
  const data = JSON.parse(raw);

  if (data.comments && data.comments.length) {
    await User.deleteMany({});
    for (const u of data.comments) {
      const hashed = await bcrypt.hash(u.password || "changeme", 10);
      const user = new User({
        nom: u.nom,
        prenom: u.prenom,
        mail: u.mail,
        password: hashed,
        admin_level: u.admin_level || 0,
      });
      await user.save();
    }
    console.log("Seeded users");
  }

  if (data.demandc && data.demandc.length) {
    await Demand.deleteMany({});
    for (const d of data.demandc) {
      // remove numeric `id` coming from db.json to avoid casting to ObjectId
      const copy = { ...d };
      if (copy.id) delete copy.id;
      const dem = new Demand(copy);
      await dem.save();
    }
    console.log("Seeded demands");
  }

  console.log("Seeding complete");
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
