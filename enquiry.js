(() => {
  const card = document.createElement("section");
  card.className = "card";
  card.innerHTML = `
    <h1>Send PJ an enquiry</h1>
    <p class="sub">This opens WhatsApp with your message ready to send. The mini-CRM below is a demo.</p>
    <form class="form-grid">
      <input class="full" name="name" placeholder="Your name" required />
      <input class="full" name="message" placeholder="What do you need?" required />
      <button class="btn full" type="submit">Continue on WhatsApp</button>
    </form>
    <p class="sub" style="margin-top:10px">This page doesn't store what you type. It goes to PJ through WhatsApp when you press send, and is used to reply to you. No WhatsApp? Email pjlongstaff05@gmail.com.</p>`;
  document.querySelector(".topbar").after(card);
  const form = card.querySelector("form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const text = "Hi PJ, I'm " + data.get("name") + ". " + data.get("message");
    location.href = "https:" + "//wa.me/447871472869?text=" + encodeURIComponent(text);
  });
})();
