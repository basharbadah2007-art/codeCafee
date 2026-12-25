const confirmedBox = document.getElementById("confirmed");
const noBookingBox = document.getElementById("noBooking");

function loadBooking() {
  const raw = getCookie("reservation");
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (data.date && data.time && data.guests && data.seating) return data;
  } catch (e) { /* invalid cookie */ }
  return null;
}

const booking = loadBooking();
if (booking) {
  document.getElementById("outDate").textContent = booking.date;
  document.getElementById("outTime").textContent = booking.time;
  document.getElementById("outGuests").textContent = booking.guests;
  document.getElementById("outSeating").textContent = booking.seating;
  confirmedBox.hidden = false;
} else {
  noBookingBox.hidden = false;
}
