// Select DOM elements
const profileCard = document.getElementById("profileCard");
const profileImage = document.getElementById("profileImage");
const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profileRole");

const updateNameBtn = document.getElementById("updateNameBtn");
const updateRoleBtn = document.getElementById("updateRoleBtn");
const toggleStatusBtn = document.getElementById("toggleStatusBtn");
const changeImageBtn = document.getElementById("changeImageBtn");

// Task 1: Update Name and Role
updateNameBtn.addEventListener("click", () => {
  const newName = prompt("Enter a new name:");
  if (newName !== null && newName.trim() !== "") {
    profileName.textContent = newName.trim();
  }
});

updateRoleBtn.addEventListener("click", () => {
  const newRole = prompt("Enter a new role:");
  if (newRole !== null && newRole.trim() !== "") {
    profileRole.textContent = newRole.trim();
  }
});

// Task 2: Toggle Active Status
toggleStatusBtn.addEventListener("click", () => {
  profileCard.classList.toggle("active-status");
});

// Task 3: Change Profile Image (Bonus)
changeImageBtn.addEventListener("click", () => {
  const newImageUrl = prompt("Enter a new image URL:");
  if (newImageUrl !== null && newImageUrl.trim() !== "") {
    profileImage.src = newImageUrl.trim();
  }
});