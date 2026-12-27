// "Alert family" button for view.html.
// Reads the numbers from the Call buttons already on the page.
// Nothing is sent automatically: the person presses Send.
(function () {
  const box = document.createElement("div");
  box.style.cssText = "max-width:600px;margin:16px auto;padding:0 16px;text-align:center";

  const css = "display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:14px;" +
    "border:0;border-radius:8px;background:#D7263D;color:#fff;font-size:18px;" +
    "text-decoration:none;cursor:pointer";

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Alert family";
  button.style.cssText = css;

  const status = document.createElement("p");
  const links = document.createElement("div");
  box.append(button, status, links);
  document.body.prepend(box);

  function numbers() {
    const found = [...document.querySelectorAll('a[href^="tel:"]')]
      .map(a => a.getAttribute("href").slice(4).replace(/[^\d+]/g, ""))
      .filter(Boolean);
    return [...new Set(found)];
  }

  function forWhatsApp(number) {
    let d = number.replace(/\D/g, "");
    if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
    return d.length === 10 ? "91" + d : d; // 91 = India
  }

  function addLink(label, href) {
    const a = document.createElement("a");
    a.textContent = label;
    a.href = href;
    a.style.cssText = css;
    links.append(a);
  }

  function showLinks(location) {
    const text = "Emergency! Please help. Medical profile: " + window.location.href +
      (location ? " Location: " + location : "");
    links.innerHTML = "";
    numbers().forEach(n => {
      addLink("WhatsApp " + n, "https://wa.me/" + forWhatsApp(n) + "?text=" + encodeURIComponent(text));
      addLink("SMS " + n, "sms:" + n + "?&body=" + encodeURIComponent(text));
    });
    status.textContent = (location ? "Location added. " : "Location not available. ") +
      "Choose a contact, then press Send.";
    button.disabled = false;
  }

  button.addEventListener("click", () => {
    if (!numbers().length) {
      status.textContent = "Contacts have not loaded. Wait a moment and try again.";
      return;
    }
    button.disabled = true;
    status.textContent = "Getting location...";
    if (!navigator.geolocation) return showLinks("");
    navigator.geolocation.getCurrentPosition(
      p => showLinks("https://maps.google.com/?q=" + p.coords.latitude + "," + p.coords.longitude),
      () => showLinks(""),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
})();
