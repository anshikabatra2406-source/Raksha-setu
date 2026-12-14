const contactsWrap = document.getElementById("contacts-wrap");
const addContactBtn = document.getElementById("add-contact");

addContactBtn.addEventListener("click", () => {
  const blocks = contactsWrap.querySelectorAll("[data-contact]");
  if (blocks.length >= 3) {
    addContactBtn.style.display = "none";
    return;
  }
  const block = document.createElement("div");
  block.className = "contact-block";
  block.setAttribute("data-contact", "");
  block.innerHTML = `
    <label>Name</label>
    <input type="text" class="c-name">
    <label>Relationship</label>
    <input type="text" class="c-rel" placeholder="e.g. Father, Sister, Friend">
    <label>Phone number</label>
    <input type="tel" class="c-phone" placeholder="10-digit mobile number">
  `;
  contactsWrap.appendChild(block);
  if (contactsWrap.querySelectorAll("[data-contact]").length >= 3) {
    addContactBtn.style.display = "none";
  }
});

document.getElementById("profile-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = e.target.querySelector("button[type=submit]");
  submitBtn.disabled = true;
  submitBtn.textContent = "Creating...";

  const contacts = [];
  document.querySelectorAll("[data-contact]").forEach(block => {
    const name = block.querySelector(".c-name").value.trim();
    const phone = block.querySelector(".c-phone").value.trim();
    const rel = block.querySelector(".c-rel").value.trim();
    if (name && phone) {
      contacts.push({ name, phone, relationship: rel || "Not specified" });
    }
  });

  if (contacts.length === 0) {
    alert("Please add at least one emergency contact with a name and phone number.");
    submitBtn.disabled = false;
    submitBtn.textContent = "Create my profile";
    return;
  }

  const profileData = {
    name: document.getElementById("name").value.trim(),
    age: document.getElementById("age").value || null,
    bloodGroup: document.getElementById("bloodGroup").value,
    city: document.getElementById("city").value,
    conditions: document.getElementById("conditions").value.trim(),
    allergies: document.getElementById("allergies").value.trim(),
    medicines: document.getElementById("medicines").value.trim(),
    hospital: document.getElementById("hospital").value.trim(),
    contacts: contacts
  };

  try {
    const id = await saveProfile(profileData);
    const link = `${window.location.origin}${window.location.pathname.replace("create.html", "")}view.html?id=${id}`;

    document.getElementById("form-screen").style.display = "none";
    document.getElementById("success-screen").style.display = "block";
    document.getElementById("profile-link").textContent = link;

    document.getElementById("copy-link").addEventListener("click", () => {
      navigator.clipboard.writeText(link);
      document.getElementById("copy-link").textContent = "Copied!";
    });
  } catch (err) {
    console.error(err);
    alert("Something went wrong saving your profile. Check that firebase-config.js has your real Firebase keys, then try again.");
    submitBtn.disabled = false;
    submitBtn.textContent = "Create my profile";
  }
});
