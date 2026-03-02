import { db } from "./firebase-init.js";
import { collection, addDoc, serverTimestamp } 
from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const company = document.getElementById("company").value;
  const message = document.getElementById("message").value;

  try {
    await addDoc(collection(db, "leads"), {
      name,
      email,
      company,
      message,
      createdAt: serverTimestamp()
    });

    alert("Message sent successfully!");
    form.reset();
  } catch (error) {
    console.error("Error adding document: ", error);
    alert("Something went wrong.");
  }
});emailjs.send("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",{
  name: name,
  email: email,
  message: message
});