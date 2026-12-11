/* ===========================================================
   Database helper functions.
   Every profile is stored in a Firestore collection called
   "profiles", with a short random ID as the document key.
   That ID is what goes in the profile's shareable link.
   =========================================================== */

// Creates a short, readable random ID like "a8f3k2"
function generateProfileId() {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789"; // no 0/o/1/l/i to avoid confusion
  let id = "";
  for (let i = 0; i < 7; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

// Saves a new profile. Returns the new profile's ID.
async function saveProfile(profileData) {
  const id = generateProfileId();
  profileData.createdAt = firebase.firestore.FieldValue.serverTimestamp();
  profileData.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
  await db.collection("profiles").doc(id).set(profileData);
  return id;
}

// Fetches one profile by its ID. Returns null if not found.
async function getProfile(id) {
  const doc = await db.collection("profiles").doc(id).get();
  if (!doc.exists) return null;
  return doc.data();
}

// Logs that a profile was viewed (so the owner could later see
// "your card was scanned 3 times this week" — a safety feature
// we discussed, not built into the UI yet, just the data layer).
async function logScan(id) {
  try {
    await db.collection("profiles").doc(id).collection("scans").add({
      scannedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (e) {
    // Non-critical — never block showing emergency info because logging failed.
    console.warn("Could not log scan:", e);
  }
}
