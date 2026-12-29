/**
 * Live Real-Time Clock & Date (Header & Nav)
 */
export function initClock() {
  function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12 || 12;
    const timeStr = `${hours}:${minutes}${ampm}`;

    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const dateStr = `${day} ${month}, ${year}`;

    const timeEl = document.getElementById('live-time');
    const dateEl = document.getElementById('live-date');
    const navTimeEl = document.getElementById('nav-live-time');

    if (timeEl) timeEl.textContent = timeStr;
    if (dateEl) dateEl.textContent = dateStr;
    if (navTimeEl) navTimeEl.textContent = `Local time — ${timeStr}`;
  }
  setInterval(updateClock, 1000);
  updateClock();
}
