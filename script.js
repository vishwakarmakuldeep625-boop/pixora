
const WHATSAPP_NUMBER = "917004255283";

// Mobile navigation
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form to WhatsApp
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const business = document.getElementById("business").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !service) {
    alert("Please complete the required fields.");
    return;
  }

  const text = `Hello PIXORA DIGITAL!

Name: ${name}
Business: ${business || "Not provided"}
Contact: ${phone}
Service: ${service}
Project: ${message || "Not provided"}`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
    "_blank"
  );
});

// Chat assistant
const chatLauncher = document.getElementById("chatLauncher");
const chatPanel = document.getElementById("chatPanel");
const chatClose = document.getElementById("chatClose");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

chatLauncher.addEventListener("click", () => {
  chatPanel.classList.toggle("open");
});

chatClose.addEventListener("click", () => {
  chatPanel.classList.remove("open");
});

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = type === "user" ? "user-message" : "bot-message";
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getReply(input) {
  const msg = input.toLowerCase();

  if (/hello|hi|hey|namaste/.test(msg)) {
    return "Hello! Welcome to PIXORA DIGITAL. How can I guide you today?";
  }

  if (/service|offer/.test(msg)) {
    return "Our services:\n1. Website Design\n2. E-Commerce\n3. Logo & Branding\n4. Website Redesign\n5. Responsive Design\n6. Domain & Launch.";
  }

  if (/price|pricing|cost|budget/.test(msg)) {
    return "Our indicative starting packages:\nStarter Website: ₹2,999\nBusiness Website: ₹5,999\nOnline Store: ₹9,999\nFinal pricing depends on your project requirements.";
  }

  if (/website|site/.test(msg)) {
    return "We can help you with a business website, starter website or online store. Tell us about your business!";
  }

  if (/portfolio|project|shree/.test(msg)) {
    return "Our portfolio features a Shree Cafe & Restaurant website concept, plus branding and e-commerce concepts. Explore the Portfolio section!";
  }

  if (/founder|kuldeep|about/.test(msg)) {
    return "PIXORA DIGITAL is founded by Kuldeep Vishwakarma. Our focus is creative website design and digital branding.";
  }

  if (/contact|whatsapp|enquiry|talk/.test(msg)) {
    return "Contact us on WhatsApp: +91 7004255283. You can also fill in the enquiry form!";
  }

  return "I can help with our services, pricing, portfolio and project enquiries. Try asking: What services do you offer?";
}

function sendChat(text) {
  const clean = text.trim();
  if (!clean) return;

  addMessage(clean, "user");
  chatInput.value = "";

  setTimeout(() => {
    addMessage(getReply(clean), "bot");
  }, 350);
}

chatForm.addEventListener("submit", function(e) {
  e.preventDefault();
  sendChat(chatInput.value);
});

document.querySelectorAll(".quick-prompts button").forEach(button => {
  button.addEventListener("click", () => {
    sendChat(button.dataset.prompt);
  });
});
