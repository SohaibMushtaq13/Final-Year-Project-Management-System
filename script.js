import { state, mockData } from "./state.js";
import { showToast } from "./utils.js";
import {
  renderAuthPage,
  setRole,
  toggleAuthMode,
  attachAuthListeners,
  handleAuthSubmit,
} from "./auth.js";
import { renderDashboardShell, getMenuItemsForRole } from "./dashboard.js";
import { renderStudentContent } from "./studentContent.js";
import { renderCoordinatorContent } from "./coordinatorContent.js";
import { renderSupervisorContent } from "./supervisorContent.js";
function renderApp() {
  const app = document.getElementById("app");
  app.innerHTML = "";
  if (state.view === "auth") {
    app.innerHTML = renderAuthPage();
    attachAuthListeners();
  } else if (state.view === "student") {
    app.innerHTML = renderDashboardShell("Student");
    attachDashboardListeners();
    renderStudentContent();
  } else if (state.view === "coordinator") {
    app.innerHTML = renderDashboardShell("Coordinator");
    attachDashboardListeners();
    renderCoordinatorContent();
  } else if (state.view === "supervisor") {
    app.innerHTML = renderDashboardShell("Supervisor");
    attachDashboardListeners();
    renderSupervisorContent();
  }
}
function logout() {
  state.currentUser = null;
  state.view = "auth";
  state.authMode = "login";
  state.activeTab = "dashboard";
  renderApp();
  showToast("Logged out successfully", "info");
}
function navigateDashboard(tabId) {
  state.activeTab = tabId;
  if (state.view === "student") renderStudentContent();
  else if (state.view === "coordinator") renderCoordinatorContent();
  else if (state.view === "supervisor") renderSupervisorContent();
  renderApp();
}
function attachDashboardListeners() {
  document.querySelectorAll(".nav-button").forEach((btn) => {
    btn.addEventListener("click", () => navigateDashboard(btn.dataset.tab));
  });
  document.querySelectorAll(".mobile-nav-button").forEach((btn) => {
    btn.addEventListener("click", () => navigateDashboard(btn.dataset.tab));
  });
  const logoutBtn = document.getElementById("logout-button");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
  }
  const mobileLogout = document.getElementById("mobile-logout");
  if (mobileLogout) {
    mobileLogout.addEventListener("click", logout);
  }
}
window.onload = () => {
  renderApp();
};

export { renderApp };
