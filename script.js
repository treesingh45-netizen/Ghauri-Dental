const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
}

const form = document.getElementById('appointmentForm');
if (form) {
  const msg = document.getElementById('formMessage');
  const dateInput = document.getElementById('date');

  if (dateInput) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    const required = ['name', 'phone', 'email', 'service', 'date', 'time'];

    const missing = required.some((key) => !String(payload[key] || '').trim());

    if (missing) {
      msg.textContent = 'Please fill all required fields.';
      msg.className = 'form-message error';
      return;
    }

    const bookings = JSON.parse(localStorage.getItem('ghauri_bookings') || '[]');
    bookings.push({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem('ghauri_bookings', JSON.stringify(bookings));

    const whatsappText = encodeURIComponent(
      `Appointment Request
Name: ${payload.name}
Phone: ${payload.phone}
Email: ${payload.email}
Service: ${payload.service}
Date: ${payload.date}
Time: ${payload.time}`
    );

    msg.textContent = 'Appointment received. Opening WhatsApp to confirm booking.';
    msg.className = 'form-message success';

    form.reset();
    window.open(`https://wa.me/923043354377?text=${whatsappText}`, '_blank', 'noopener');
  });
}
