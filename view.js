function esc(str) {
  if (!str) return "";
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function timeAgo(timestamp) {
  if (!timestamp || !timestamp.toDate) return "";
  const diffMs = Date.now() - timestamp.toDate().getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} minute${mins === 1 ? "" : "s"} ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

(async function loadProfile() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const loadingEl = document.getElementById("loading");
  const notFoundEl = document.getElementById("not-found");
  const viewEl = document.getElementById("profile-view");

  if (!id) {
    loadingEl.style.display = "none";
    notFoundEl.style.display = "block";
    return;
  }

  try {
    const profile = await getProfile(id);

    if (!profile) {
      loadingEl.style.display = "none";
      notFoundEl.style.display = "block";
      return;
    }

    logScan(id); // fire and forget

    document.getElementById("v-name").textContent = profile.name || "Unnamed profile";
    document.getElementById("v-blood").textContent = profile.bloodGroup || "—";

    if (profile.age) {
      document.getElementById("v-age").textContent = profile.age;
    } else {
      document.getElementById("v-age-wrap").style.display = "none";
    }

    if (profile.city) {
      document.getElementById("v-city").textContent = profile.city;
    } else {
      document.getElementById("v-city-wrap").style.display = "none";
    }

    function fillSection(sectionId, valueId, value) {
      if (value) {
        document.getElementById(sectionId).style.display = "block";
        document.getElementById(valueId).textContent = value;
      }
    }
    fillSection("s-conditions", "v-conditions", profile.conditions);
    fillSection("s-allergies", "v-allergies", profile.allergies);
    fillSection("s-medicines", "v-medicines", profile.medicines);
    fillSection("s-hospital", "v-hospital", profile.hospital);

    const contactsWrap = document.getElementById("v-contacts");
    (profile.contacts || []).forEach(c => {
      const row = document.createElement("div");
      row.className = "e-contact";
      row.innerHTML = `
        <div>
          <div class="who">${esc(c.name)}</div>
          <div class="rel">${esc(c.relationship)}</div>
        </div>
        <a class="call" href="tel:${esc(c.phone)}">Call</a>
      `;
      contactsWrap.appendChild(row);
    });

    if (profile.updatedAt) {
      document.getElementById("v-updated").textContent =
        "Profile last updated " + timeAgo(profile.updatedAt);
    }

    loadingEl.style.display = "none";
    viewEl.style.display = "block";

  } catch (err) {
    console.error(err);
    loadingEl.style.display = "none";
    notFoundEl.style.display = "block";
  }
})();
