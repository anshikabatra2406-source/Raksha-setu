/* ===========================================================
   Firebase configuration
   -----------------------------------------------------------
   This is the ONLY file you need to edit to make the database
   work. Follow these steps (takes about 5 minutes):

   1. Go to https://console.firebase.google.com
   2. Click "Add project" -> give it any name, e.g. "raksha-setu"
      (you can turn off Google Analytics, you don't need it)
   3. Once created, click the "</>" (web) icon to add a web app.
      Give it a nickname, click "Register app".
   4. Firebase will show you a code block with a firebaseConfig
      object. Copy ONLY the values and paste them below,
      replacing the placeholder text in quotes.
   5. In the left sidebar, click "Build" -> "Firestore Database"
      -> "Create database" -> choose "Start in test mode" for now
      (we will tighten security rules later, test mode is fine
      while you are the only one testing).
   6. Save this file. That's it — the site will now read and
      write real data.

   IMPORTANT: "Test mode" means anyone with your database link
   could technically read/write it. That's OK for now while you
   and a few friends are testing. Before sharing this widely,
   we will add proper security rules — just remind me when you
   get there.
   =========================================================== */

const firebaseConfig = {
  apiKey: "AIzaSyAXZoVhfbciM9BA4qAJcgrea6PX58rVk7A",
  authDomain: "raksha-setu-ce093.firebaseapp.com",
  projectId: "raksha-setu-ce093",
  storageBucket: "raksha-setu-ce093.firebasestorage.app",
  messagingSenderId: "148224504877",
  appId: "1:148224504877:web:7099b532aeef59bc8ef4a4"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
