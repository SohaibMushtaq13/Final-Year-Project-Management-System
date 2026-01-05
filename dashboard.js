import { state } from './state.js';
function renderDashboardShell(role) {
  const menuItems = getMenuItemsForRole(role);
  return `
      <div class="flex h-screen w-full overflow-hidden fade-in">
          <aside class="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col z-20 hidden md:flex">
              <div class="p-6 flex items-center gap-3 border-b border-gray-100 dark:border-gray-800">
                  <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white"><span class="material-symbols-outlined">hub</span></div>
                  <h1 class="font-bold text-xl tracking-tight">FYPMS</h1>
              </div>
            
              <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
                  ${menuItems
                    .map(
                      (item) => `
                      <button data-tab="${item.id}" class="nav-button w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        state.activeTab === item.id
                          ? "bg-primary text-white shadow-md"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                      }">
                          <span class="material-symbols-outlined">${
                            item.icon
                          }</span>
                          <span class="font-medium text-sm">${
                            item.label
                          }</span>
                      </button>
                  `
                    )
                    .join("")}
              </nav>
              <div class="p-4 border-t border-gray-100 dark:border-gray-800">
                  <button id="logout-button" class="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all">
                      <span class="material-symbols-outlined">logout</span>
                      <span class="font-medium text-sm">Logout</span>
                  </button>
              </div>
          </aside>
          <div class="md:hidden fixed top-0 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-30 flex items-center justify-between p-4">
               <div class="flex items-center gap-2">
                  <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white"><span class="material-symbols-outlined">hub</span></div>
                  <h1 class="font-bold text-lg">FYPMS</h1>
              </div>
              <button id="mobile-logout" class="text-red-500"><span class="material-symbols-outlined">logout</span></button>
          </div>
          <main class="flex-1 flex flex-col h-full relative overflow-hidden bg-background-light dark:bg-background-dark md:pt-0 pt-16">
              <header class="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-8 shrink-0 hidden md:flex">
                  <h2 class="text-xl font-bold capitalize">${state.activeTab.replace(
                    "-",
                    " "
                  )}</h2>
                  <div class="flex items-center gap-4">
                      <div class="flex flex-col text-right">
                          <span class="text-sm font-bold">${
                            state.selectedRole
                          } User</span>
                          <span class="text-xs text-gray-500">${
                            state.currentUser || "user@fypms.edu"
                          }</span>
                      </div>
                      <div class="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                          <img src="https://ui-avatars.com/api/?name=${
                            state.selectedRole
                          }&background=2b7cee&color=fff" class="w-full h-full">
                      </div>
                  </div>
              </header>
              <div id="content-area" class="flex-1 overflow-y-auto p-6 md:p-8">
                  </div>
          </main>
        
          <nav class="md:hidden fixed bottom-0 w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 flex justify-around p-2 z-30">
               ${menuItems
                 .slice(0, 4)
                 .map(
                   (item) => `
                  <button data-tab="${item.id}" class="mobile-nav-button flex flex-col items-center p-2 ${
                     state.activeTab === item.id
                       ? "text-primary"
                       : "text-gray-500"
                   }">
                      <span class="material-symbols-outlined text-2xl">${
                        item.icon
                      }</span>
                      <span class="text-[10px] mt-1">${item.label}</span>
                  </button>
              `
                 )
                 .join("")}
          </nav>
      </div>
      `;
}
function getMenuItemsForRole(role) {
  if (role === "Student") {
    return [
      { id: "dashboard", label: "Dashboard", icon: "dashboard" },
      { id: "groups", label: "My Group", icon: "groups" },
      {
        id: "group-progress",
        label: "Group Progress View",
        icon: "bar_chart",
      },
      {
        id: "week-progress",
        label: "Week Progress Track",
        icon: "timeline",
      },
      { id: "submit-idea", label: "Submit Idea", icon: "lightbulb" },
      { id: "tasks", label: "Tasks", icon: "task_alt" },
      { id: "uploads", label: "Documents", icon: "upload_file" },
      { id: "notifications", label: "Alerts", icon: "notifications" },
    ];
  } else if (role === "Coordinator") {
    return [
      { id: "dashboard", label: "Dashboard", icon: "dashboard" },
      { id: "review-ideas", label: "Review Ideas", icon: "rate_review" },
      {
        id: "assign-tasks",
        label: "Assign Tasks",
        icon: "assignment_add",
      },
      { id: "announcements", label: "Announcements", icon: "campaign" },
      { id: "plagiarism", label: "Plagiarism Check", icon: "verified" },
      {
        id: "manage-groups",
        label: "Manage Groups",
        icon: "folder_managed",
      },
      { id: "feedback", label: "Marks/Feedback", icon: "grade" },
    ];
  } else if (role === "Supervisor") {
    return [
      { id: "dashboard", label: "Dashboard", icon: "dashboard" },
      { id: "my-groups", label: "Track Groups", icon: "group_work" },
      { id: "progress", label: "Progress Check", icon: "analytics" },
    ];
  }
}
export { renderDashboardShell, getMenuItemsForRole };