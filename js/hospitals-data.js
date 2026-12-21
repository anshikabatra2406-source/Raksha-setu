/* ===========================================================
   Hospital dataset — Indore, Bhopal, Gwalior
   -----------------------------------------------------------
   Sourced from public hospital directories and official
   college/hospital listings (Nov 2026 research).

   IMPORTANT — verify before real use:
   - Coordinates are APPROXIMATE, based on known neighbourhood/
     locality, not exact geocoded addresses. Good enough for a
     demo ranking, not for actual navigation yet.
   - Phone numbers are NOT verified for most entries — many are
     left blank on purpose rather than guessed.
   - "bedsAvailable" is a placeholder (null = "not connected
     yet"). This is exactly the field a real hospital partner
     dashboard would update live, as discussed in the project
     plan. Until then, it's honest to show "not available" than
     to fake a number.
   =========================================================== */

const HOSPITALS = [
  {
    name: "MY Hospital (Maharaja Yeshwantrao Hospital)",
    city: "Indore",
    area: "Nehru Stadium Road",
    type: "Government",
    specialties: ["general", "trauma", "orthopedics", "surgery"],
    lat: 22.7279, lng: 75.8630,
    phone: null,
    bedsAvailable: null
  },
  {
    name: "Bombay Hospital Indore",
    city: "Indore",
    area: "Eastern Ring Road",
    type: "Private",
    specialties: ["cardiology", "general", "surgery", "neurology"],
    lat: 22.6987, lng: 75.8745,
    phone: "0731-2365100",
    bedsAvailable: null
  },
  {
    name: "Choithram Hospital & Research Centre",
    city: "Indore",
    area: "Manik Bagh Road",
    type: "Private",
    specialties: ["general", "oncology", "cardiology", "nephrology"],
    lat: 22.7067, lng: 75.8873,
    phone: null,
    bedsAvailable: null
  },
  {
    name: "Apollo Hospitals Indore",
    city: "Indore",
    area: "Vijay Nagar",
    type: "Private",
    specialties: ["cardiology", "oncology", "transplant", "neurology", "orthopedics"],
    lat: 22.7445, lng: 75.8930,
    phone: "0731-2445566",
    bedsAvailable: null
  },
  {
    name: "CHL Hospital",
    city: "Indore",
    area: "A.B. Road",
    type: "Private",
    specialties: ["general", "surgery", "orthopedics", "trauma"],
    lat: 22.7000, lng: 75.8800,
    phone: null,
    bedsAvailable: null
  },

  {
    name: "Hamidia Hospital",
    city: "Bhopal",
    area: "Old Bhopal (near Gandhi Medical College)",
    type: "Government",
    specialties: ["general", "trauma", "surgery", "obstetrics"],
    lat: 23.2650, lng: 77.3980,
    phone: null,
    bedsAvailable: null
  },
  {
    name: "AIIMS Bhopal",
    city: "Bhopal",
    area: "Saket Nagar",
    type: "Government",
    specialties: ["general", "cardiology", "neurology", "oncology", "trauma", "transplant"],
    lat: 23.2010, lng: 77.4360,
    phone: null,
    bedsAvailable: null
  },
  {
    name: "Jai Prakash District Hospital",
    city: "Bhopal",
    area: "Shivaji Nagar",
    type: "Government",
    specialties: ["general", "trauma", "surgery"],
    lat: 23.2400, lng: 77.4150,
    phone: null,
    bedsAvailable: null
  },
  {
    name: "Apollo Sage Hospital",
    city: "Bhopal",
    area: "Bawadiya Kalan",
    type: "Private",
    specialties: ["cardiology", "neurology", "orthopedics", "urology"],
    lat: 23.2200, lng: 77.4450,
    phone: null,
    bedsAvailable: null
  },

  {
    name: "Jaya Arogya (J.A.) Hospital",
    city: "Gwalior",
    area: "Lashkar",
    type: "Government",
    specialties: ["general", "trauma", "surgery", "orthopedics"],
    lat: 26.2000, lng: 78.1700,
    phone: null,
    bedsAvailable: null
  },
  {
    name: "BIMR Hospital",
    city: "Gwalior",
    area: "Thatipur",
    type: "Private",
    specialties: ["general", "cardiology", "orthopedics"],
    lat: 26.2300, lng: 78.2100,
    phone: null,
    bedsAvailable: null
  },
  {
    name: "Bansal Hospital Gwalior",
    city: "Gwalior",
    area: "City Centre",
    type: "Private",
    specialties: ["general", "surgery", "obstetrics"],
    lat: 26.2150, lng: 78.1900,
    phone: null,
    bedsAvailable: null
  }
];
