import { state } from './state.js';
import { renderApp } from './script.js';
import { showToast } from './utils.js';
function renderAuthPage() {
  const isLogin = state.authMode === "login";
  const role = state.selectedRole;
 
  let idLabel = "Roll Number";
  let idPlaceholder = "e.g., 2021-CS-101";
  if (role !== "Student") {
    idLabel = "Employee ID";
    idPlaceholder = "e.g., EMP-9988";
  }
  return `
      <div class="flex h-full w-full fade-in">
          <div class="hidden lg:flex w-1/2 bg-gray-900 relative items-center justify-center overflow-hidden">
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2940&auto=format&fit=crop" class="absolute inset-0 w-full h-full object-cover opacity-40">
              <div class="relative z-10 p-12 text-white max-w-lg">
                  <div class="flex items-center gap-3 mb-6">
                      <div class="p-3 bg-primary rounded-xl"><span class="material-symbols-outlined text-3xl">hub</span></div>
                      <h1 class="text-3xl font-bold">FYPMS</h1>
                  </div>
                  <h2 class="text-4xl font-bold mb-4">Manage your academic journey.</h2>
                  <p class="text-lg text-gray-300">The centralized platform for students, coordinators, and supervisors to collaborate on Final Year Projects.</p>
              </div>
          </div>
          <div class="flex-1 flex flex-col justify-center items-center p-6 bg-background-light dark:bg-background-dark overflow-y-auto">
              <div class="w-full max-w-md space-y-8">
                  <div class="flex p-1 bg-gray-200 dark:bg-gray-800 rounded-lg">
                      ${["Student", "Coordinator", "Supervisor"]
                        .map(
                          (r) => `
                          <button data-role="${r}" class="role-button flex-1 py-2 text-sm font-bold rounded-md transition-all ${
                            state.selectedRole === r
                              ? "bg-white dark:bg-gray-700 shadow-sm text-primary"
                              : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                          }">
                              ${r}
                          </button>
                      `
                        )
                        .join("")}
                  </div>
                  <div class="text-center">
                      <h2 class="text-3xl font-bold text-gray-900 dark:text-white">
                          ${
                            isLogin
                              ? `Welcome back, ${role}!`
                              : `Create ${role} Account`
                          }
                      </h2>
                      <p class="mt-2 text-gray-600 dark:text-gray-400">
                          ${
                            isLogin
                              ? "Enter your credentials to access your dashboard."
                              : "Fill in the details to get started."
                          }
                      </p>
                  </div>
                  <form id="authForm" class="space-y-6">
                      ${
                        !isLogin
                          ? `
                          <div>
                              <label class="block text-sm font-medium mb-2">Full Name</label>
                              <input type="text" required class="w-full rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 h-12 px-4 focus:ring-2 focus:ring-primary" placeholder="John Doe">
                          </div>
                          <div>
                              <label class="block text-sm font-medium mb-2">${idLabel}</label>
                              <input type="text" required class="w-full rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 h-12 px-4 focus:ring-2 focus:ring-primary" placeholder="${idPlaceholder}">
                          </div>
                          ${
                            role !== "Student"
                              ? `
                          <div>
                              <label class="block text-sm font-medium mb-2">Department</label>
                              <input type="text" required class="w-full rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 h-12 px-4 focus:ring-2 focus:ring-primary" placeholder="Computer Science">
                          </div>`
                              : ""
                          }
                      `
                          : ""
                      }
                      <div>
                          <label class="block text-sm font-medium mb-2">Email Address</label>
                          <input type="email" required class="w-full rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 h-12 px-4 focus:ring-2 focus:ring-primary" placeholder="name@university.edu">
                      </div>
                      <div>
                          <label class="block text-sm font-medium mb-2">Password</label>
                          <input type="password" required class="w-full rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 h-12 px-4 focus:ring-2 focus:ring-primary" placeholder="••••••••">
                      </div>
                      ${
                        !isLogin
                          ? `
                          <div>
                              <label class="block text-sm font-medium mb-2">Confirm Password</label>
                              <input type="password" required class="w-full rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 h-12 px-4 focus:ring-2 focus:ring-primary" placeholder="••••••••">
                          </div>
                      `
                          : ""
                      }
                      <button type="submit" class="w-full h-12 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-colors">
                          ${isLogin ? "Log In" : "Sign Up"}
                      </button>
                  </form>
                  <div class="text-center text-sm">
                      <span class="text-gray-600 dark:text-gray-400">
                          ${
                            isLogin
                              ? "Don't have an account?"
                              : "Already have an account?"
                          }
                      </span>
                      <button id="toggle-auth" class="font-bold text-primary hover:underline ml-1">
                          ${isLogin ? "Sign Up" : "Log In"}
                      </button>
                  </div>
              </div>
          </div>
      </div>
      `;
}
function setRole(role) {
  state.selectedRole = role;
  renderApp();
}
function toggleAuthMode() {
  state.authMode = state.authMode === "login" ? "signup" : "login";
  renderApp();
}
function attachAuthListeners() {
  document.querySelectorAll('.role-button').forEach(btn => {
    btn.addEventListener('click', () => setRole(btn.dataset.role));
  });
  const toggleBtn = document.getElementById('toggle-auth');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleAuthMode);
  }
  const form = document.getElementById('authForm');
  if (form) {
    form.addEventListener('submit', handleAuthSubmit);
  }
}
function handleAuthSubmit(e) {
  e.preventDefault();
 
  const btn = e.target.querySelector("button");
  const originalText = btn.innerText;
  btn.innerText = "Processing...";
  btn.disabled = true;
  setTimeout(() => {
    btn.innerText = originalText;
    btn.disabled = false;
    if (state.authMode === "signup") {
      showToast("Account created! Please log in.");
      state.authMode = "login";
      renderApp();
    } else {
    
      state.currentUser = `${state.selectedRole.toLowerCase()}@fypms.edu`;
      state.view = state.selectedRole.toLowerCase();
      showToast(`Logged in as ${state.selectedRole}`);
      renderApp();
    }
  }, 1000);
}
export { renderAuthPage, setRole, toggleAuthMode, attachAuthListeners, handleAuthSubmit };

window.setRole = setRole;
window.toggleAuthMode = toggleAuthMode;
window.handleAuthSubmit = handleAuthSubmit;