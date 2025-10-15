// Bootstrap 5 compatible JavaScript

// Logout functionality
function logout() {
  // You can customize this function based on your authentication system
  const confirmLogout = confirm("Are you sure you want to logout?");

  if (confirmLogout) {
    // Show loading state
    showLoading();

    // Simulate logout process
    setTimeout(() => {
      // Here you would typically:
      // 1. Clear session/local storage
      // 2. Redirect to login page
      // 3. Make API call to logout endpoint

      alert("You have been logged out successfully!");

      // Example: Clear any stored user data
      localStorage.clear();
      sessionStorage.clear();

      // Example: Redirect to login page
      // window.location.href = '/login';

      hideLoading();
    }, 1000);
  }
}

// Show loading state
function showLoading() {
  const logoutBtn = document.querySelector(".dropdown-item");
  if (logoutBtn) {
    logoutBtn.innerHTML =
      '<i class="bi bi-arrow-clockwise me-2"></i>Logging out...';
    logoutBtn.disabled = true;
    logoutBtn.classList.add("loading");
  }
}

// Hide loading state
function hideLoading() {
  const logoutBtn = document.querySelector(".dropdown-item");
  if (logoutBtn) {
    logoutBtn.innerHTML = '<i class="bi bi-box-arrow-right me-2"></i>Logout';
    logoutBtn.disabled = false;
    logoutBtn.classList.remove("loading");
  }
}

// Bootstrap 5 dropdown event handlers
document.addEventListener("DOMContentLoaded", function () {
  console.log("useStory webpage with Bootstrap 5 loaded successfully!");

  // Get the dropdown element
  const dropdownElement = document.getElementById("profileDropdown");

  if (dropdownElement) {
    // Bootstrap 5 dropdown events
    dropdownElement.addEventListener("show.bs.dropdown", function () {
      console.log("Dropdown is about to be shown");
    });

    dropdownElement.addEventListener("shown.bs.dropdown", function () {
      console.log("Dropdown has been shown");
    });

    dropdownElement.addEventListener("hide.bs.dropdown", function () {
      console.log("Dropdown is about to be hidden");
    });

    dropdownElement.addEventListener("hidden.bs.dropdown", function () {
      console.log("Dropdown has been hidden");
    });
  }

  // Initialize any other components if needed
  initializeTooltips();
  initializeAnimations();
});

// Initialize Bootstrap tooltips (if any are added later)
function initializeTooltips() {
  const tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
  );
  const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
}

// Initialize custom animations
function initializeAnimations() {
  // Add entrance animations to cards
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add("animate__animated", "animate__fadeInUp");
  });
}

// Function to update user information dynamically
function updateUserInfo(username, email, profileImageUrl) {
  // Update username in dropdown
  const usernameElement = document.querySelector(".dropdown-menu h6");
  if (usernameElement) {
    usernameElement.textContent = username;
  }

  // Update email in dropdown
  const emailElement = document.querySelector(".dropdown-menu small");
  if (emailElement) {
    emailElement.textContent = email;
  }

  // Update profile images
  const profileImages = document.querySelectorAll('img[alt="Profile"]');
  profileImages.forEach((img) => {
    if (profileImageUrl) {
      img.src = profileImageUrl;
    }
  });
}

// Function to show notifications (using Bootstrap alerts)
function showNotification(message, type = "info") {
  const alertHTML = `
        <div class="alert alert-${type} alert-dismissible fade show position-fixed top-0 end-0 m-3" role="alert" style="z-index: 9999;">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;

  document.body.insertAdjacentHTML("beforeend", alertHTML);

  // Auto remove after 5 seconds
  setTimeout(() => {
    const alert = document.querySelector(".alert:last-of-type");
    if (alert) {
      const bsAlert = new bootstrap.Alert(alert);
      bsAlert.close();
    }
  }, 5000);
}

// Function to toggle theme (for future dark mode implementation)
function toggleTheme() {
  const body = document.body;
  const navbar = document.querySelector(".navbar");

  if (body.getAttribute("data-bs-theme") === "dark") {
    body.setAttribute("data-bs-theme", "light");
    navbar.className = navbar.className.replace(
      "navbar-dark bg-dark",
      "navbar-light bg-white"
    );
    localStorage.setItem("theme", "light");
  } else {
    body.setAttribute("data-bs-theme", "dark");
    navbar.className = navbar.className.replace(
      "navbar-light bg-white",
      "navbar-dark bg-dark"
    );
    localStorage.setItem("theme", "dark");
  }
}

// Load saved theme on page load
function loadSavedTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    toggleTheme();
  }
}

// Keyboard shortcuts
document.addEventListener("keydown", function (event) {
  // Escape key to close any open dropdowns
  if (event.key === "Escape") {
    const openDropdowns = document.querySelectorAll(".dropdown-menu.show");
    openDropdowns.forEach((dropdown) => {
      const bsDropdown = bootstrap.Dropdown.getInstance(
        dropdown.previousElementSibling
      );
      if (bsDropdown) {
        bsDropdown.hide();
      }
    });
  }

  // Ctrl/Cmd + L for logout
  if ((event.ctrlKey || event.metaKey) && event.key === "l") {
    event.preventDefault();
    logout();
  }
});

// Optional: Add smooth scrolling for any anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// Example usage functions:
// updateUserInfo('Jane Smith', 'jane.smith@example.com', 'path/to/profile-image.jpg');
// showNotification('Welcome back!', 'success');
// toggleTheme();

// ============= USER STORY FUNCTIONALITY =============

// Global variables
let userStoryCounter = 0;
let requirements = [];

// Toggle project dropdown based on radio button selection
function toggleProjectDropdown() {
  const existingProjectRadio = document.getElementById("existingProject");
  const dropdown = document.getElementById("existingProjectDropdown");

  if (existingProjectRadio.checked) {
    dropdown.style.display = "block";
    // Add smooth slide down animation
    dropdown.style.opacity = "0";
    dropdown.style.transform = "translateY(-10px)";

    setTimeout(() => {
      dropdown.style.transition = "all 0.3s ease";
      dropdown.style.opacity = "1";
      dropdown.style.transform = "translateY(0)";
    }, 10);
  } else {
    dropdown.style.transition = "all 0.3s ease";
    dropdown.style.opacity = "0";
    dropdown.style.transform = "translateY(-10px)";

    setTimeout(() => {
      dropdown.style.display = "none";
    }, 300);
  }
}

// Helper function to get project name from value
function getProjectName(projectValue) {
  const projectMap = {
    project1: "E-commerce Platform",
    project2: "Customer Management System",
    project3: "Inventory Management Tool",
    project4: "Social Media Dashboard",
    project5: "Learning Management System",
    project6: "Task Management App",
    project7: "Financial Tracking System",
    project8: "Healthcare Portal",
  };

  return projectMap[projectValue] || projectValue;
}

// Add requirement function
function addRequirement() {
  const requirementInput = document.querySelector(".requirement-input");
  const requirementText = requirementInput.value.trim();

  if (requirementText === "") {
    showNotification("Please enter a requirement before adding.", "warning");
    return;
  }

  // Add to requirements array
  requirements.push(requirementText);

  // Clear input
  requirementInput.value = "";

  // Update requirements list display
  updateRequirementsList();

  showNotification("Requirement added successfully!", "success");
}

// Update requirements list display
function updateRequirementsList() {
  const requirementsList = document.getElementById("requirementsList");

  if (requirements.length === 0) {
    requirementsList.innerHTML = "";
    return;
  }

  let html =
    '<div class="mt-2"><small class="text-muted fw-bold">Added Requirements:</small><ul class="list-group list-group-flush mt-1">';

  requirements.forEach((req, index) => {
    html += `
      <li class="list-group-item d-flex justify-content-between align-items-center px-0 py-1">
        <small>${req}</small>
        <button class="btn btn-sm btn-outline-danger" onclick="removeRequirement(${index})">
          <i class="bi bi-x"></i>
        </button>
      </li>
    `;
  });

  html += "</ul></div>";
  requirementsList.innerHTML = html;
}

// Remove requirement function
function removeRequirement(index) {
  requirements.splice(index, 1);
  updateRequirementsList();
  showNotification("Requirement removed.", "info");
}

// Create user story function
function createUserStory() {
  const userStory = document.getElementById("userStory").value.trim();

  if (userStory === "") {
    showNotification("Please enter a user story before creating.", "warning");
    return;
  }

  if (requirements.length === 0) {
    showNotification("Please add at least one requirement.", "warning");
    return;
  }

  // Get project type and validate existing project selection
  const projectType = document.querySelector(
    'input[name="projectType"]:checked'
  ).value;
  let selectedProject = "";

  if (projectType === "existing") {
    selectedProject = document.getElementById("existingProjectSelect").value;
    if (!selectedProject) {
      showNotification("Please select an existing project.", "warning");
      return;
    }
  }

  // Get project answers
  const answers = {
    objective: document.getElementById("question1").value.trim(),
    users: document.getElementById("question2").value.trim(),
    features: document.getElementById("question3").value.trim(),
    criteria: document.getElementById("question4").value.trim(),
    projectType: projectType,
    selectedProject: selectedProject,
  };

  // Create accordion item
  userStoryCounter++;
  addUserStoryToAccordion(
    userStoryCounter,
    userStory,
    [...requirements],
    answers
  );

  // Clear form
  document.getElementById("userStory").value = "";
  requirements = [];
  updateRequirementsList();

  // Hide empty state
  document.getElementById("emptyState").style.display = "none";

  showNotification("User story created successfully!", "success");
}

// Add user story to accordion
function addUserStoryToAccordion(id, userStory, requirementsList, answers) {
  const accordion = document.getElementById("userStoriesAccordion");

  const accordionItem = `
    <div class="accordion-item" id="story-${id}">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" 
                data-bs-target="#collapse-${id}" aria-expanded="false" aria-controls="collapse-${id}">
          <div class="d-flex w-100 justify-content-between me-3">
            <span><strong>Story #${id}</strong></span>
            <small class="text-muted">${
              requirementsList.length
            } requirement(s)</small>
          </div>
        </button>
      </h2>
      <div id="collapse-${id}" class="accordion-collapse collapse" data-bs-parent="#userStoriesAccordion">
        <div class="accordion-body">
          <!-- User Story -->
          <div class="mb-3">
            <h6 class="text-primary"><i class="bi bi-journal-text me-2"></i>User Story</h6>
            <p class="bg-light p-3 rounded">${userStory}</p>
          </div>
          
          <!-- Project Context -->
          <div class="mb-3">
            <h6 class="text-success"><i class="bi bi-info-circle me-2"></i>Project Context</h6>
            <div class="row g-2">
              <div class="col-md-6">
                <small class="text-muted">Objective:</small>
                <p class="small">${answers.objective || "Not specified"}</p>
              </div>
              <div class="col-md-6">
                <small class="text-muted">Target Users:</small>
                <p class="small">${answers.users || "Not specified"}</p>
              </div>
              <div class="col-md-6">
                <small class="text-muted">Key Features:</small>
                <p class="small">${answers.features || "Not specified"}</p>
              </div>
              <div class="col-md-6">
                <small class="text-muted">Project Type:</small>
                <span class="badge ${
                  answers.projectType === "new" ? "bg-success" : "bg-info"
                }">${answers.projectType}</span>
                ${
                  answers.selectedProject
                    ? `<div class="mt-1"><small class="text-muted">Selected Project:</small><br><span class="small fw-semibold">${getProjectName(
                        answers.selectedProject
                      )}</span></div>`
                    : ""
                }
              </div>
            </div>
          </div>
          
          <!-- Requirements -->
          <div class="mb-3">
            <h6 class="text-warning"><i class="bi bi-list-check me-2"></i>Requirements</h6>
            <ul class="list-group">
              ${requirementsList
                .map(
                  (req, index) => `
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  ${req}
                  <button class="btn btn-sm btn-outline-primary" onclick="addLowLevelRequirement(${id}, ${index})">
                    <i class="bi bi-plus"></i> Add Details
                  </button>
                </li>
                <div id="lowlevel-${id}-${index}" class="ms-4"></div>
              `
                )
                .join("")}
            </ul>
          </div>
          
          <!-- Actions -->
          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-outline-danger" onclick="deleteUserStory(${id})">
              <i class="bi bi-trash me-1"></i>Delete
            </button>
            <button class="btn btn-sm btn-outline-secondary" onclick="exportUserStory(${id})">
              <i class="bi bi-download me-1"></i>Export
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  accordion.insertAdjacentHTML("beforeend", accordionItem);
}

// Add low-level requirement function
function addLowLevelRequirement(storyId, reqIndex) {
  const prompt = window.prompt("Enter a low-level requirement detail:");

  if (prompt && prompt.trim() !== "") {
    const container = document.getElementById(
      `lowlevel-${storyId}-${reqIndex}`
    );
    const lowLevelReq = `
      <div class="mt-2 p-2 bg-light rounded border-start border-primary border-3">
        <small class="text-muted"><i class="bi bi-arrow-return-right me-1"></i>Detail:</small>
        <span class="small">${prompt.trim()}</span>
        <button class="btn btn-sm btn-link text-danger p-0 ms-2" onclick="this.parentElement.remove()">
          <i class="bi bi-x"></i>
        </button>
      </div>
    `;

    container.insertAdjacentHTML("beforeend", lowLevelReq);
    showNotification("Low-level requirement added!", "success");
  }
}

// Delete user story function
function deleteUserStory(id) {
  if (confirm("Are you sure you want to delete this user story?")) {
    document.getElementById(`story-${id}`).remove();

    // Check if accordion is empty
    const accordion = document.getElementById("userStoriesAccordion");
    if (accordion.children.length === 1) {
      // Only empty state remains
      document.getElementById("emptyState").style.display = "block";
    }

    showNotification("User story deleted.", "info");
  }
}

// Export user story function
function exportUserStory(id) {
  const storyElement = document.getElementById(`story-${id}`);
  const userStory = storyElement.querySelector(".bg-light").textContent;
  const requirements = Array.from(
    storyElement.querySelectorAll(".list-group-item")
  ).map((item) => item.textContent.replace("Add Details", "").trim());

  const exportData = {
    id: id,
    userStory: userStory,
    requirements: requirements,
    createdAt: new Date().toISOString(),
  };

  // Create and download JSON file
  const dataStr = JSON.stringify(exportData, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `user-story-${id}.json`;
  link.click();

  URL.revokeObjectURL(url);
  showNotification("User story exported successfully!", "success");
}

// Enter key event listeners for requirements input
document.addEventListener("DOMContentLoaded", function () {
  // Existing initialization code...

  // Add enter key listener for requirement input
  setTimeout(() => {
    const requirementInput = document.querySelector(".requirement-input");
    if (requirementInput) {
      requirementInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          addRequirement();
        }
      });
    }
  }, 100);
});
