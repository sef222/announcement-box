import { initializeApp }
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getDatabase,
    ref,
    set
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAuZWH_bBiHT19xQ4-_r6CxolOx3QXHi3o",
  authDomain: "tts-3d077.firebaseapp.com",
  databaseURL: "https://tts-3d077-default-rtdb.firebaseio.com",
  projectId: "tts-3d077",
  storageBucket: "tts-3d077.firebasestorage.app",
  messagingSenderId: "640453784809",
  appId: "1:640453784809:web:159576128da9c8706fec78"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

document
.getElementById("sendBtn")
.addEventListener("click", async () => {

    const text =
        document.getElementById("message").value;

    if(!text) return;

    await set(
        ref(db, "announcement"),
        {
            text: text,
            timestamp: Date.now()
        }
    );

    document.getElementById("status")
        .innerText = "Message Sent!";
});