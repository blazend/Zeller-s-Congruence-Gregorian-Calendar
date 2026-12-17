const WEEKDAYS = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday"
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const form = document.getElementById("calcForm");
const dayInput = document.getElementById("day");
const monthSelect = document.getElementById("month");
const yearInput = document.getElementById("year");
const errorEl = document.getElementById("errorMsg");
const weekdayOut = document.getElementById("weekdayOut");
const dateOut = document.getElementById("dateOut");
const metaOut = document.getElementById("metaOut");
const resetBtn = document.getElementById("resetBtn");

function mod(n, m) {
  return ((n % m) + m) % m;
}

function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function validateDate(day, month, year) {
  if (!Number.isInteger(year) || year < 1583 || year > 9999) {
    return "Enter a year between 1583 and 9999.";
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return "Select a valid month.";
  }
  if (!Number.isInteger(day) || day < 1) {
    return "Enter a day of 1 or higher.";
  }
  const maxDay = daysInMonth(year, month);
  if (day > maxDay) {
    return `${MONTHS[month - 1]} ${year} has ${maxDay} days.`;
  }
  return null;
}

function computeZeller(day, month, year) {
  const q = day;
  let m = month;
  let y = year;

  if (m === 1 || m === 2) {
    m += 12;
    y -= 1;
  }

  const K = mod(y, 100);
  const J = Math.floor(y / 100);
  const raw =
    q +
    Math.floor((13 * (m + 1)) / 5) +
    K +
    Math.floor(K / 4) +
    Math.floor(J / 4) +
    5 * J;
  const h = mod(raw, 7);

  return {
    h,
    m,
    K,
    J,
    weekday: WEEKDAYS[h]
  };
}

function runCalculation() {
  const day = Number(dayInput.value);
  const month = Number(monthSelect.value);
  const year = Number(yearInput.value);

  const validationError = validateDate(day, month, year);
  if (validationError) {
    errorEl.textContent = validationError;
    return;
  }

  errorEl.textContent = "";
  const res = computeZeller(day, month, year);

  weekdayOut.textContent = res.weekday;
  dateOut.textContent = `${MONTHS[month - 1]} ${day}, ${year}`;
  metaOut.textContent = `h = ${res.h} · m = ${res.m} · K = ${res.K} · J = ${res.J}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  runCalculation();
});

resetBtn.addEventListener("click", () => {
  dayInput.value = "";
  monthSelect.value = "1";
  yearInput.value = "";
  errorEl.textContent = "";
  weekdayOut.textContent = "—";
  dateOut.textContent = "Enter a date to calculate";
  metaOut.textContent = "h = — · m = — · K = — · J = —";
});

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const [d, m, y] = btn.dataset.date.split(",");
    dayInput.value = d;
    monthSelect.value = m;
    yearInput.value = y;
    runCalculation();
  });
});

runCalculation();