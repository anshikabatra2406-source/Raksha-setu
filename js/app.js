// Remembers the last profile opened on this phone,
// so the installed app can open it again.
(function () {
  try {
    const id = new URLSearchParams(window.location.search).get("id");
    if (id) {
      localStorage.setItem("rakshaProfileId", id);
    } else {
      const saved = localStorage.getItem("rakshaProfileId");
      if (saved) window.location.replace("view.html?id=" + encodeURIComponent(saved));
    }
  } catch (e) {
    console.warn("Could not remember the profile:", e);
  }
})();
