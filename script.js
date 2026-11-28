"use strict";

const form = document.querySelector("#appointment-form");
const statusMessage = document.querySelector("#form-status");
const dateField = document.querySelector("#appointment-date");

// Prevent choosing a date before today.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
dateField.min = localToday;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) {
    return;
  }

  statusMessage.textContent =
    "Your appointment request has been checked successfully. Demo only: no information was sent or saved.";
  statusMessage.focus();
  form.reset();
  dateField.min = localToday;
});
