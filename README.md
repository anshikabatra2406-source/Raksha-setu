# Raksha Setu (रक्षा सेतु)

A medical emergency profile system. Anyone can create a private profile
with their blood group, conditions, medicines, and emergency contacts,
and get a shareable link. If they're ever found injured, whoever opens
that link sees what responders need, immediately.

Currently being piloted for **Indore, Bhopal, and Gwalior**.

## Status: Version 1 (profile + view only)

This version covers:
- [x] Create a profile (`create.html`)
- [x] Get a private shareable link
- [x] Anyone opening the link sees the emergency view (`view.html`)
- [x] Tap-to-call emergency contacts

Not yet built (planned next):
- [ ] Voice-trigger setup guide (Siri Shortcuts / Google Assistant)
- [ ] Lock-screen widget / one-tap SOS trigger
- [ ] Hospital partner alerts
- [ ] Urgency classifier (triage-rule based)
- [ ] Hospital ranking by distance + specialty + bed availability

## How to run this yourself

1. **Set up the database** — open `js/firebase-config.js` and follow the
   steps written at the top of that file. It takes about 5 minutes and
   is free.
2. **Open `index.html` in a browser** to test locally. Firestore will
   work even when you open the file directly, no server needed.
3. **To let friends test it on their own phones**, you'll need to host
   it somewhere live — Netlify or Vercel both have a free tier for a
   project this size. Ask me when you're ready for this step.

## File structure

```
raksha-setu/
├── index.html          -> landing page
├── create.html         -> profile creation form
├── view.html           -> emergency view (what a finder sees)
├── css/style.css        -> all styling
└── js/
    ├── firebase-config.js  -> YOUR database keys go here
    ├── db.js                -> save/read profile functions
    ├── create.js            -> form submission logic
    └── view.js              -> displays a profile from its ID
```

## Important notes

- This is **not a replacement for calling 108** in a real emergency.
  It's meant to make the minutes after that call more useful.
- Firestore is currently set to "test mode" while you're testing with
  friends. Before sharing this more widely, the security rules need
  to be tightened so people can only edit their own profile.
- No organ or blood matching, no automatic hospital integration yet —
  those need real hospital partnerships first, by design.
