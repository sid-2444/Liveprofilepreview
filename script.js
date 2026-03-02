const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const bioInput = document.getElementById("bioInput");

const previewName = document.getElementById("previewName");
const previewAge = document.getElementById("previewAge");
const previewBio = document.getElementById("previewBio");

// Real-time update
nameInput.addEventListener("input", () => {
  previewName.textContent = nameInput.value
  ? "Name: "+ nameInput.value
  : "Name: ";
});

ageInput.addEventListener("input", () => {
  previewAge.textContent = ageInput.value 
    ? "Age: " + ageInput.value 
    : "Age: ";
});

bioInput.addEventListener("input", () => {
  previewBio.textContent = bioInput.value
  ? "Bio: " + bioInput.value
  : "Bio: ";
});