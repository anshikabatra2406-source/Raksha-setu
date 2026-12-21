/* ===========================================================
   Hospital ranking logic
   -----------------------------------------------------------
   Score = weighted combination of:
     - distance (closer is better)
     - specialty match (does the hospital list the needed care?)
     - government/private is shown but NOT scored, deliberately —
       ranking shouldn't bias toward one sector, just toward
       speed and the right kind of care.

   This is a transparent, explainable weighted-scoring model,
   not a black-box ML model — same reasoning as the triage
   checker: with no historical outcome data (which hospital
   actually helped fastest), a clear, inspectable formula is the
   honest choice. The weights below are a reasonable starting
   point, not a clinically validated standard — worth saying
   out loud if this is ever presented as more than a prototype.
   =========================================================== */

let userLocation = null;

// Haversine formula — distance in km between two lat/lng points
function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

document.getElementById("use-location").addEventListener("click", () => {
  const statusEl = document.getElementById("location-status");
  if (!navigator.geolocation) {
    statusEl.textContent = "Your browser doesn't support location access.";
    return;
  }
  statusEl.textContent = "Requesting location...";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      statusEl.textContent = "Location captured — rankings will include real distance.";
    },
    (err) => {
      statusEl.textContent = "Couldn't get location (" + err.message + "). Ranking will use specialty match only.";
    }
  );
});

document.getElementById("find-btn").addEventListener("click", () => {
  const city = document.getElementById("city-select").value;
  const specialty = document.getElementById("specialty-select").value;
  const resultsEl = document.getElementById("results");

  if (!city) {
    resultsEl.innerHTML = `<p style="color:var(--red);">Please select a city first.</p>`;
    return;
  }

  let candidates = HOSPITALS.filter(h => h.city === city);

  // Score each hospital
  candidates = candidates.map(h => {
    let score = 0;
    let dist = null;

    if (userLocation) {
      dist = distanceKm(userLocation.lat, userLocation.lng, h.lat, h.lng);
      // Closer = higher score. 0 km -> 50 points, 20km+ -> ~0 points.
      score += Math.max(0, 50 - dist * 2.5);
    }

    if (specialty && h.specialties.includes(specialty)) {
      score += 40; // meaningful bonus for a real specialty match
    } else if (!specialty) {
      score += 10; // no preference stated, small neutral baseline
    }

    return { ...h, score, dist };
  });

  // Sort best first
  candidates.sort((a, b) => b.score - a.score);

  if (candidates.length === 0) {
    resultsEl.innerHTML = `<p>No hospitals listed yet for ${city} in this prototype.</p>`;
    return;
  }

  resultsEl.innerHTML = candidates.map((h, i) => `
    <div class="e-contact" style="flex-direction:column; align-items:flex-start; gap:6px; padding:18px;">
      <div style="display:flex; justify-content:space-between; width:100%;">
        <strong>${i + 1}. ${h.name}</strong>
        <span style="font-size:0.8rem; color:var(--ink-soft);">${h.type}</span>
      </div>
      <div style="font-size:0.88rem; color:var(--ink-soft);">${h.area}, ${h.city}</div>
      ${h.dist !== null ? `<div style="font-size:0.85rem;">~${h.dist.toFixed(1)} km away</div>` : ""}
      <div style="font-size:0.85rem;">
        Specialties: ${h.specialties.join(", ")}
      </div>
      <div style="font-size:0.85rem; color:var(--amber);">
        Beds available: ${h.bedsAvailable === null ? "Not connected yet" : h.bedsAvailable}
      </div>
      ${h.phone ? `<a class="call" href="tel:${h.phone}" style="margin-top:6px;">Call ${h.phone}</a>` : ""}
    </div>
  `).join("");
});
