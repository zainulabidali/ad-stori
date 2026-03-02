function openWhatsApp() {
  const phone = "+971503015544"; 
  const message = "Hi Ad Story, I want to scale my startup in UAE.";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}