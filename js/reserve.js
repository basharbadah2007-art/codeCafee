const form = document.getElementById("reserveForm");
const dateInput = document.getElementById("date");
const timeSelect = document.getElementById("time");
const guestsSelect = document.getElementById("guests");
const dateError = document.getElementById("dateError");

const sumDate = document.getElementById("sumDate");
const sumTime = document.getElementById("sumTime");
const sumGuests = document.getElementById("sumGuests");
const sumSeating = document.getElementById("sumSeating");

function getSeating() {
  return form.querySelector('input[name="seating"]:checked').value;
}

function updateSummary() {
  sumDate.textContent = dateInput.value || "Not selected";
  sumTime.textContent = timeSelect.value || "Not selected";
  sumGuests.textContent = guestsSelect.value;
  sumSeating.textContent = getSeating();
}

// Today's date as YYYY-MM-DD in local time (to compare with the date input)
function getTodayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
}

// Live summary
form.addEventListener("input", updateSummary);
form.addEventListener("change", function () {
  updateSummary();
  dateError.hidden = true;
});

// Clear button: wait until the browser resets the fields, then restore summary
form.addEventListener("reset", function () {
  dateError.hidden = true;
  setTimeout(updateSummary, 0);
});

// Submit (runs only after HTML validation succeeds)
form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (dateInput.value < getTodayString()) {
    dateError.textContent = "Please choose today or a future date.";
    dateError.hidden = false;
    dateInput.focus();
    return; // stay on the reservation page
  }
  dateError.hidden = true;

  // Only the four booking details are stored (no name or email)
  const booking = {
    date: dateInput.value,
    time: timeSelect.value,
    guests: guestsSelect.value,
    seating: getSeating()
  };
  setCookie("reservation", JSON.stringify(booking), 1);
  window.location.href = "thanks.html";
});

updateSummary();
