// Preselect the job chosen with "Apply Now" (apply.html?job=...)
const position = document.getElementById("position");
const chosenJob = new URLSearchParams(location.search).get("job");
if (position && chosenJob) position.value = chosenJob;

// Date of birth cannot be in the future
const dob = document.getElementById("dob");
if (dob) dob.max = new Date().toISOString().split("T")[0];

// Returns an error message, or "" when the field is valid
function getError(field) {
  const value = field.value.trim();
  if (!value) return "This field is required.";
  if (field.id === "name" && !/^[A-Za-z .]{3,}$/.test(value)) return "Enter at least 3 letters.";
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
  if (field.id === "phone" && !/^[6-9]\d{9}$/.test(value)) return "Enter a 10-digit number starting with 6-9.";
  if (field.id === "dob") {
    const limit = new Date();
    limit.setFullYear(limit.getFullYear() - 18);
    if (new Date(value) > limit) return "You must be at least 18 years old.";
  }
  if (field.type === "file") {
    const file = field.files[0];
    if (!/\.(pdf|docx?)$/i.test(file.name)) return "Upload a PDF, DOC or DOCX file.";
    if (file.size > 2 * 1024 * 1024) return "File must be 2 MB or smaller.";
  }
  return "";
}

document.querySelectorAll("form").forEach(function (form) {
  const success = form.querySelector(".alert");

  form.addEventListener("submit", function (event) {
    event.preventDefault();               // front-end only: nothing is sent
    let firstInvalid = null;
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      const message = getError(field);
      field.classList.toggle("is-invalid", message !== "");
      field.nextElementSibling.textContent = message;
      if (message && !firstInvalid) firstInvalid = field;
    });
    success.classList.toggle("d-none", firstInvalid !== null);
    if (firstInvalid) { firstInvalid.focus(); return; }

    success.textContent = (form.id === "applyForm" ? "Application submitted successfully!" : "Message submitted successfully!") + " (Demo only: no data is sent or saved.)";
    form.reset();
  });
});
