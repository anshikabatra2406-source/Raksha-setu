/* ===========================================================
   Urgency classifier
   -----------------------------------------------------------
   Loosely based on the Emergency Severity Index (ESI), a real
   5-level framework used in hospital triage. It sorts patients
   by how soon they need intervention, not just pain level.

   This is a RULE-BASED system (if X, then priority = Y), not a
   machine-learning model — deliberately, because with no real
   patient outcome data to train on, a transparent rule set is
   both safer and more honest than a model dressed up to look
   smart. The "data science" value here is in how the rules are
   structured and justified, and this is also the natural place
   to plug in a trained model later if real, labelled data is
   ever available.

   Each symptom has a weight group:
   - "red"    -> immediate, life-threatening (ESI Level 1-2 equivalent)
   - "yellow" -> urgent, needs care soon (ESI Level 3 equivalent)
   - "green"  -> less urgent (ESI Level 4-5 equivalent)
   =========================================================== */

const SYMPTOMS = [
  { id: "unconscious", label: "Not responding / unconscious", level: "red" },
  { id: "breathing", label: "Not breathing, or struggling badly to breathe", level: "red" },
  { id: "bleeding_severe", label: "Heavy bleeding that won't stop with pressure", level: "red" },
  { id: "chest_pain", label: "Chest pain or pressure", level: "red" },
  { id: "stroke_signs", label: "Sudden face drooping, slurred speech, or one-sided weakness", level: "red" },
  { id: "seizure", label: "Seizure / fit happening now", level: "red" },
  { id: "severe_allergic", label: "Throat swelling or breathing trouble after a sting/food/medicine", level: "red" },
  { id: "major_trauma", label: "Visible bone, major deformity, or fall from height", level: "red" },

  { id: "bleeding_moderate", label: "Bleeding that is controlled but won't fully stop", level: "yellow" },
  { id: "vomiting_persistent", label: "Repeated vomiting, unable to keep fluids down", level: "yellow" },
  { id: "high_fever", label: "High fever (feels very hot, but person is alert)", level: "yellow" },
  { id: "moderate_pain", label: "Significant pain limiting movement", level: "yellow" },
  { id: "dehydration", label: "Signs of dehydration (dizziness, very dry mouth)", level: "yellow" },
  { id: "animal_bite", label: "Animal or snake bite", level: "yellow" },

  { id: "minor_cut", label: "Minor cut or scrape", level: "green" },
  { id: "mild_fever", label: "Mild fever, person is alert and talking normally", level: "green" },
  { id: "sprain", label: "Twisted ankle / mild sprain, can bear some weight", level: "green" },
  { id: "mild_pain", label: "Mild pain, not limiting movement", level: "green" }
];

const RESULTS = {
  red: {
    level: "Priority: Immediate",
    action: "Call 108 right now. Do not wait.",
    explanation: "One or more signs point to a possible life-threatening emergency. In ESI terms, this matches Level 1-2 — needing attention within minutes. Call 108, keep the person as still and calm as possible, and if you have their Raksha Setu profile link, open it so responders can see their medical history and contacts immediately."
  },
  yellow: {
    level: "Priority: Urgent",
    action: "Seek medical care within the next hour.",
    explanation: "These signs suggest the situation needs a doctor soon, but doesn't appear immediately life-threatening right now. In ESI terms, this is closer to Level 3 — stable for now, but shouldn't be delayed. Head to the nearest hospital or clinic, and call 108 if anything changes or worsens."
  },
  green: {
    level: "Priority: Can wait",
    action: "A clinic visit when convenient is likely enough.",
    explanation: "Based on what's checked, this doesn't look urgent. In ESI terms, this is closer to Level 4-5. Still, if anything changes — new symptoms, worsening pain, confusion — treat it as more urgent and recheck."
  },
  none: {
    level: "Nothing selected",
    action: "Tick what applies, or if truly nothing is wrong, no action needed.",
    explanation: "No symptoms were selected, so there's nothing to assess."
  }
};

// Render the checklist
const listEl = document.getElementById("symptom-list");
SYMPTOMS.forEach(s => {
  const row = document.createElement("label");
  row.className = "symptom-item";
  row.innerHTML = `
    <input type="checkbox" value="${s.id}" data-level="${s.level}">
    <span>${s.label}</span>
  `;
  listEl.appendChild(row);
});

document.getElementById("triage-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const checked = listEl.querySelectorAll("input:checked");
  let highestLevel = "none";

  const priority = { red: 3, yellow: 2, green: 1, none: 0 };
  checked.forEach(box => {
    const lvl = box.getAttribute("data-level");
    if (priority[lvl] > priority[highestLevel]) highestLevel = lvl;
  });

  const result = RESULTS[highestLevel];

  const banner = document.getElementById("result-banner");
  banner.className = "triage-result " + highestLevel;
  document.getElementById("result-level").textContent = result.level;
  document.getElementById("result-action").textContent = result.action;
  document.getElementById("result-explanation").textContent = result.explanation;

  document.getElementById("checklist-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "block";
});

document.getElementById("restart-btn").addEventListener("click", () => {
  document.getElementById("triage-form").reset();
  document.getElementById("result-screen").style.display = "none";
  document.getElementById("checklist-screen").style.display = "block";
});
