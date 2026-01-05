import { state } from './state.js';
import { showToast } from './utils.js';
function renderStudentContent() {
  const container = document.getElementById("content-area");
  const tab = state.activeTab;
  if (tab === "dashboard") {
    container.innerHTML = `
              <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 fade-in">
                  <div class="lg:col-span-2 space-y-6">
                      <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                          <div class="h-32 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 mb-4 relative overflow-hidden">
                              <div class="absolute inset-0 bg-black/20"></div>
                              <div class="absolute bottom-4 left-4 text-white">
                                  <h3 class="text-xl font-bold">AI-Powered Performance Predictor</h3>
                                  <p class="text-sm opacity-90">Supervisor: Dr. Alan Turing</p>
                              </div>
                          </div>
                          <div class="flex items-center justify-between mb-2">
                              <span class="text-sm font-medium">Progress</span>
                              <span class="text-sm font-bold text-primary">75%</span>
                          </div>
                          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                              <div class="bg-primary h-2.5 rounded-full" style="width: 75%"></div>
                          </div>
                      </div>
                    
                      <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                          <h3 class="font-bold text-lg mb-4">Pending Tasks</h3>
                          <div class="space-y-3">
                              <div class="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl transition-colors cursor-pointer border border-gray-100 dark:border-gray-700">
                                  <div class="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center shrink-0"><span class="material-symbols-outlined">description</span></div>
                                  <div class="flex-1">
                                      <h4 class="font-bold text-sm">Final Report Draft</h4>
                                      <p class="text-xs text-gray-500">Due: Tomorrow, 11:59 PM</p>
                                  </div>
                                  <span class="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full">High</span>
                              </div>
                              <div class="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl transition-colors cursor-pointer border border-gray-100 dark:border-gray-700">
                                  <div class="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0"><span class="material-symbols-outlined">code</span></div>
                                  <div class="flex-1">
                                      <h4 class="font-bold text-sm">Submit Source Code</h4>
                                      <p class="text-xs text-gray-500">Due: Oct 30</p>
                                  </div>
                                  <span class="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">Medium</span>
                              </div>
                          </div>
                      </div>
                  </div>
                
                  <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                      <h3 class="font-bold text-lg mb-4">Notifications</h3>
                       <div class="space-y-4">
                          <div class="flex gap-3">
                              <div class="w-2 h-2 mt-2 rounded-full bg-red-500 shrink-0"></div>
                              <div>
                                  <p class="text-sm font-medium">New comment from Supervisor</p>
                                  <p class="text-xs text-gray-500">2 hours ago</p>
                              </div>
                          </div>
                          <div class="flex gap-3">
                              <div class="w-2 h-2 mt-2 rounded-full bg-green-500 shrink-0"></div>
                              <div>
                                  <p class="text-sm font-medium">Proposal Approved</p>
                                  <p class="text-xs text-gray-500">1 day ago</p>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          `;
  } else if (tab === "groups") {
    container.innerHTML = `
              <div class="max-w-4xl mx-auto fade-in">
                  <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                      <div class="flex justify-between items-center mb-6">
                          <h2 class="text-2xl font-bold">Group Management</h2>
                          <button class="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                              <span class="material-symbols-outlined">person_add</span> Add Member
                          </button>
                      </div>
                    
                      <div class="space-y-4">
                          <div class="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl flex items-center justify-between">
                              <div class="flex items-center gap-4">
                                  <div class="w-10 h-10 rounded-full bg-gray-300"></div>
                                  <div>
                                      <p class="font-bold">John Doe (You)</p>
                                      <p class="text-xs text-gray-500">Leader</p>
                                  </div>
                              </div>
                              <span class="text-green-500 text-sm font-bold">Active</span>
                          </div>
                          <div class="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl flex items-center justify-between">
                              <div class="flex items-center gap-4">
                                  <div class="w-10 h-10 rounded-full bg-purple-300"></div>
                                  <div>
                                      <p class="font-bold">Jane Smith</p>
                                      <p class="text-xs text-gray-500">Member</p>
                                  </div>
                              </div>
                              <button class="text-red-500 text-sm hover:underline">Remove</button>
                          </div>
                      </div>
                      <div class="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                          <h3 class="font-bold mb-4">Group Settings</h3>
                          <div class="grid gap-4">
                              <input type="text" value="Alpha Team" class="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-transparent" placeholder="Group Name">
                              <input type="url" value="https://github.com/alpha/repo" class="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-transparent" placeholder="GitHub Repository">
                              <button class="bg-gray-900 dark:bg-gray-600 text-white py-2 rounded-lg font-bold">Save Changes</button>
                          </div>
                      </div>
                  </div>
              </div>
          `;
  } else if (tab === "group-progress") {
    container.innerHTML = `
          <div class="flex flex-col gap-6 fade-in">
              <div class="flex flex-wrap gap-2">
                  <a class="text-text-light-secondary dark:text-text-dark-secondary text-sm font-medium leading-normal hover:text-primary" href="#">All Groups</a>
                  <span class="text-text-light-secondary dark:text-text-dark-secondary text-sm font-medium leading-normal">/</span>
                  <span class="text-text-light-primary dark:text-text-dark-primary text-sm font-medium leading-normal">InnovateX Solutions</span>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-4">
                  <h1 class="text-text-light-primary dark:text-text-dark-primary text-3xl font-black leading-tight tracking-[-0.033em]">Progress for InnovateX Solutions</h1>
                  <button class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark text-text-light-primary dark:text-text-dark-primary text-sm font-bold leading-normal tracking-[0.015em] gap-2">
                      <span class="material-symbols-outlined text-base">ios_share</span>
                      <span class="truncate">Export Report</span>
                  </button>
              </div>
              <div class="p-6 rounded-xl shadow-[0_0_4px_rgba(0,0,0,0.05)] bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
                  <div class="flex flex-col md:flex-row gap-6">
                      <div class="w-full md:w-1/3 bg-center bg-no-repeat aspect-video md:aspect-square bg-cover rounded-lg" data-alt="Abstract gradient representing the project's theme" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBWUaO_NoXJQ4ozxp7MC7gZsWOcRbwLY0i1NvkWl-CXLkW6S1x7gctNNSgDtSQ3p24EXNt2kD6rFHb4_6aqunT8g8cwhp0fPnlOdLtHMv_J7bT-8tu-7Y9OKOiS0cmiRXw1RSGGWedmBrcbEejB4du9GvhwdrNPO88mavFnw42At_RwUCDMZE2kPSdc5d-AP7-ODP-1YNvdaaR8aPew8UNF1udoykKI7RMA-5vVON1pWD_RtYi4XFkqyU01ZeuMYmB17Oitl4fwi3Uy");'></div>
                      <div class="flex w-full flex-col justify-center gap-2">
                          <p class="text-text-light-secondary dark:text-text-dark-secondary text-sm font-medium">Project Title</p>
                          <p class="text-text-light-primary dark:text-text-dark-primary text-xl font-bold leading-tight tracking-[-0.015em]">AI-Powered Student Support Chatbot</p>
                          <div class="flex flex-col gap-1 mt-4">
                              <p class="text-text-light-secondary dark:text-text-dark-secondary text-sm font-medium">Group Members</p>
                              <p class="text-text-light-primary dark:text-text-dark-primary text-base font-normal leading-normal">John Doe (12345), Jane Smith (67890)</p>
                          </div>
                      </div>
                  </div>
              </div>
              <div class="pb-3 border-b border-border-light dark:border-border-dark">
                  <div class="flex gap-8">
                      <a class="flex flex-col items-center justify-center border-b-[3px] border-b-primary text-primary pb-[13px] pt-4" href="#">
                          <p class="text-sm font-bold leading-normal tracking-[0.015em]">Tasks & Submissions</p>
                      </a>
                      <a class="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-text-light-secondary dark:text-text-dark-secondary hover:text-text-light-primary dark:hover:text-text-dark-primary pb-[13px] pt-4" href="#">
                          <p class="text-sm font-bold leading-normal tracking-[0.015em]">Progress Analytics</p>
                      </a>
                      <a class="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-text-light-secondary dark:text-text-dark-secondary hover:text-text-light-primary dark:hover:text-text-dark-primary pb-[13px] pt-4" href="#">
                          <p class="text-sm font-bold leading-normal tracking-[0.015em]">Documents</p>
                      </a>
                  </div>
              </div>
              <div class="bg-card-light dark:bg-card-dark rounded-xl shadow-[0_0_4px_rgba(0,0,0,0.05)] overflow-hidden border border-border-light dark:border-border-dark">
                  <div class="overflow-x-auto">
                      <table class="w-full text-left">
                          <thead class="bg-background-light dark:bg-background-dark">
                              <tr>
                                  <th class="px-6 py-3 text-xs font-semibold text-text-light-secondary dark:text-text-dark-secondary uppercase tracking-wider">Task Name</th>
                                  <th class="px-6 py-3 text-xs font-semibold text-text-light-secondary dark:text-text-dark-secondary uppercase tracking-wider">Due Date</th>
                                  <th class="px-6 py-3 text-xs font-semibold text-text-light-secondary dark:text-text-dark-secondary uppercase tracking-wider">Status</th>
                                  <th class="px-6 py-3 text-xs font-semibold text-text-light-secondary dark:text-text-dark-secondary uppercase tracking-wider">Marks</th>
                                  <th class="px-6 py-3 text-xs font-semibold text-text-light-secondary dark:text-text-dark-secondary uppercase tracking-wider text-right">Actions</th>
                              </tr>
                          </thead>
                          <tbody class="divide-y divide-border-light dark:divide-border-dark">
                              <tr>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-light-primary dark:text-text-dark-primary">Project Proposal</td>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-text-dark-secondary">2024-03-15</td>
                                  <td class="px-6 py-4 whitespace-nowrap">
                                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Submitted</span>
                                  </td>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-text-dark-secondary">85/100</td>
                                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                      <div class="flex justify-end gap-4">
                                          <a class="text-primary hover:underline" href="#">View</a>
                                          <a class="text-primary hover:underline" href="#">Feedback</a>
                                      </div>
                                  </td>
                              </tr>
                              <tr>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-light-primary dark:text-text-dark-primary">Literature Review</td>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-text-dark-secondary">2024-04-10</td>
                                  <td class="px-6 py-4 whitespace-nowrap">
                                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Late</span>
                                  </td>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-text-dark-secondary">70/100</td>
                                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                      <div class="flex justify-end gap-4">
                                          <a class="text-primary hover:underline" href="#">View</a>
                                          <a class="text-primary hover:underline" href="#">Feedback</a>
                                      </div>
                                  </td>
                              </tr>
                              <tr>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-light-primary dark:text-text-dark-primary">System Design Document</td>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-text-dark-secondary">2024-05-01</td>
                                  <td class="px-6 py-4 whitespace-nowrap">
                                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Pending</span>
                                  </td>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-text-dark-secondary">--/100</td>
                                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                      <div class="flex justify-end gap-4">
                                          <a class="text-text-light-secondary dark:text-text-dark-secondary cursor-not-allowed" href="#">View</a>
                                          <a class="text-primary hover:underline" href="#">Provide Mark</a>
                                      </div>
                                  </td>
                              </tr>
                              <tr>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-light-primary dark:text-text-dark-primary">Final Report</td>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-text-dark-secondary">2024-06-15</td>
                                  <td class="px-6 py-4 whitespace-nowrap">
                                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Not Submitted</span>
                                  </td>
                                  <td class="px-6 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-text-dark-secondary">--/100</td>
                                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                      <div class="flex justify-end gap-4">
                                          <span class="text-text-light-secondary dark:text-text-dark-secondary">No actions</span>
                                      </div>
                                  </td>
                              </tr>
                          </tbody>
                      </table>
                  </div>
              </div>
          </div>
      `;
  } else if (tab === "week-progress") {
    container.innerHTML = `
          <div class="mx-auto max-w-7xl fade-in">
              <div class="flex flex-wrap items-center justify-between gap-4">
                  <div class="flex flex-col gap-1">
                      <p class="text-3xl font-bold leading-tight tracking-tighter text-gray-900 dark:text-white">Weekly Progress Tracker</p>
                      <p class="text-base font-normal leading-normal text-gray-500 dark:text-gray-400">Project Alpha: AI-Powered Recommendation Engine</p>
                  </div>
                  <button class="flex h-10 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary px-5 py-2 text-sm font-bold text-white">
                      <span class="material-symbols-outlined text-base">add</span>
                      <span>Log Progress</span>
                  </button>
              </div>
              <div class="mt-6 flex gap-2 overflow-x-auto py-2">
                  <button class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-4 text-primary">
                      <p class="text-sm font-medium leading-normal">Current Week</p>
                  </button>
                  <button class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-200 dark:bg-gray-800 px-4 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700">
                      <p class="text-sm font-medium leading-normal">Week 10</p>
                  </button>
                  <button class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-200 dark:bg-gray-800 px-4 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700">
                      <p class="text-sm font-medium leading-normal">Week 9</p>
                  </button>
                  <button class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-200 dark:bg-gray-800 px-4 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700">
                      <p class="text-sm font-medium leading-normal">Week 8</p>
                  </button>
                  <button class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full border border-gray-300 dark:border-gray-700 bg-transparent px-4 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                      <p class="text-sm font-medium leading-normal">All Weeks</p>
                  </button>
              </div>
              <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                  <div class="flex flex-col gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
                      <p class="text-base font-medium leading-normal text-gray-600 dark:text-gray-400">Tasks Completed</p>
                      <p class="tracking-light text-3xl font-bold leading-tight text-gray-900 dark:text-white">5 / 8</p>
                      <div class="flex items-center gap-1 text-sm font-medium text-green-600">
                          <span class="material-symbols-outlined text-base">trending_up</span>
                          <span>+10% from last week</span>
                      </div>
                  </div>
                  <div class="flex flex-col gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
                      <p class="text-base font-medium leading-normal text-gray-600 dark:text-gray-400">Overdue Tasks</p>
                      <p class="tracking-light text-3xl font-bold leading-tight text-gray-900 dark:text-white">1</p>
                      <div class="flex items-center gap-1 text-sm font-medium text-red-600">
                          <span class="material-symbols-outlined text-base">trending_down</span>
                          <span>-5% from last week</span>
                      </div>
                  </div>
                  <div class="flex flex-col gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
                      <p class="text-base font-medium leading-normal text-gray-600 dark:text-gray-400">Hours Logged</p>
                      <p class="tracking-light text-3xl font-bold leading-tight text-gray-900 dark:text-white">12.5</p>
                      <div class="flex items-center gap-1 text-sm font-medium text-green-600">
                          <span class="material-symbols-outlined text-base">trending_up</span>
                          <span>+2% from last week</span>
                      </div>
                  </div>
              </div>
              <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                  <div class="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 lg:col-span-2">
                      <div class="flex flex-col">
                          <p class="text-base font-medium leading-normal text-gray-800 dark:text-gray-200">Weekly Task Completion</p>
                          <p class="text-sm font-normal text-gray-500 dark:text-gray-400">Progress for the current week</p>
                      </div>
                      <div class="flex min-h-[250px] flex-1 flex-col justify-end gap-4">
                          <svg fill="none" height="100%" preserveaspectratio="none" viewbox="0 0 472 150" width="100%" xmlns="http://www.w3.org/2000/svg">
                              <path d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25V149H0V109Z" fill="url(#paint0_linear_chart)"></path>
                              <path d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25" stroke="#2b7cee" stroke-linecap="round" stroke-width="3"></path>
                              <defs>
                                  <lineargradient gradientunits="userSpaceOnUse" id="paint0_linear_chart" x1="236" x2="236" y1="1" y2="149">
                                      <stop stop-color="#2b7cee" stop-opacity="0.2"></stop>
                                      <stop offset="1" stop-color="#2b7cee" stop-opacity="0"></stop>
                                  </lineargradient>
                              </defs>
                          </svg>
                          <div class="flex justify-around">
                              <p class="text-xs font-bold leading-normal tracking-wide text-gray-500 dark:text-gray-400">Mon</p>
                              <p class="text-xs font-bold leading-normal tracking-wide text-gray-500 dark:text-gray-400">Tue</p>
                              <p class="text-xs font-bold leading-normal tracking-wide text-gray-500 dark:text-gray-400">Wed</p>
                              <p class="text-xs font-bold leading-normal tracking-wide text-gray-500 dark:text-gray-400">Thu</p>
                              <p class="text-xs font-bold leading-normal tracking-wide text-gray-500 dark:text-gray-400">Fri</p>
                              <p class="text-xs font-bold leading-normal tracking-wide text-gray-500 dark:text-gray-400">Sat</p>
                              <p class="text-xs font-bold leading-normal tracking-wide text-gray-500 dark:text-gray-400">Sun</p>
                          </div>
                      </div>
                  </div>
                  <div class="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
                      <div class="flex flex-col">
                          <p class="text-base font-medium leading-normal text-gray-800 dark:text-gray-200">Project Health</p>
                          <p class="text-sm font-normal text-gray-500 dark:text-gray-400">Overall completion</p>
                      </div>
                      <div class="relative flex flex-1 items-center justify-center">
                          <svg class="h-full w-full" viewbox="0 0 36 36">
                              <path class="stroke-gray-200 dark:stroke-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke-width="3"></path>
                              <path class="stroke-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke-dasharray="62, 100" stroke-linecap="round" stroke-width="3"></path>
                          </svg>
                          <div class="absolute inset-0 flex flex-col items-center">
                              <span class="text-4xl font-bold text-gray-900 dark:text-white">62%</span>
                              <span class="text-sm text-gray-500 dark:text-gray-400">Completed</span>
                          </div>
                      </div>
                  </div>
              </div>
              <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div class="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
                      <h3 class="text-base font-medium text-gray-800 dark:text-gray-200">Weekly Task List</h3>
                      <div class="flex flex-col gap-3">
                          <div class="flex items-center gap-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 p-3">
                              <input checked="" class="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:ring-offset-gray-900" type="checkbox"/>
                              <span class="flex-1 text-sm font-medium text-gray-900 dark:text-gray-200">Design database schema</span>
                              <span class="rounded-full bg-green-100 dark:bg-green-900/50 px-2 py-0.5 text-xs font-semibold text-green-700 dark:text-green-400">Done</span>
                          </div>
                          <div class="flex items-center gap-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 p-3">
                              <input checked="" class="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:ring-offset-gray-900" type="checkbox"/>
                              <span class="flex-1 text-sm font-medium text-gray-900 dark:text-gray-200">Setup CI/CD pipeline</span>
                              <span class="rounded-full bg-green-100 dark:bg-green-900/50 px-2 py-0.5 text-xs font-semibold text-green-700 dark:text-green-400">Done</span>
                          </div>
                          <div class="flex items-center gap-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 p-3">
                              <input class="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:ring-offset-gray-900" type="checkbox"/>
                              <span class="flex-1 text-sm font-medium text-gray-900 dark:text-gray-200">Develop user authentication</span>
                              <span class="rounded-full bg-yellow-100 dark:bg-yellow-900/50 px-2 py-0.5 text-xs font-semibold text-yellow-700 dark:text-yellow-400">In Progress</span>
                          </div>
                          <div class="flex items-center gap-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 p-3">
                              <input class="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:ring-offset-gray-900" type="checkbox"/>
                              <span class="flex-1 text-sm font-medium text-gray-900 dark:text-gray-200">Create API endpoints</span>
                              <span class="rounded-full bg-gray-200 dark:bg-gray-700 px-2 py-0.5 text-xs font-semibold text-gray-700 dark:text-gray-300">To-Do</span>
                          </div>
                      </div>
                  </div>
                  <div class="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
                      <h3 class="text-base font-medium text-gray-800 dark:text-gray-200">Milestone Tracker</h3>
                      <div class="relative flex flex-col gap-6 pl-4">
                          <div class="absolute left-6 top-2 h-[calc(100%-1rem)] w-0.5 bg-gray-200 dark:bg-gray-700"></div>
                          <div class="relative flex items-center gap-4">
                              <div class="z-10 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                                  <span class="material-symbols-outlined text-sm text-white" style="font-size: 14px; font-variation-settings: 'FILL' 1;">check</span>
                              </div>
                              <div class="flex-1">
                                  <p class="text-sm font-medium text-gray-900 dark:text-gray-200">Proposal Submission</p>
                                  <p class="text-xs text-gray-500 dark:text-gray-400">Due: March 15, 2024</p>
                              </div>
                          </div>
                          <div class="relative flex items-center gap-4">
                              <div class="z-10 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                                  <span class="material-symbols-outlined text-sm text-white" style="font-size: 14px; font-variation-settings: 'FILL' 1;">check</span>
                              </div>
                              <div class="flex-1">
                                  <p class="text-sm font-medium text-gray-900 dark:text-gray-200">Literature Review</p>
                                  <p class="text-xs text-gray-500 dark:text-gray-400">Due: April 10, 2024</p>
                              </div>
                          </div>
                          <div class="relative flex items-center gap-4">
                              <div class="z-10 h-5 w-5 rounded-full border-2 border-primary bg-background-light dark:bg-background-dark"></div>
                              <div class="flex-1">
                                  <p class="text-sm font-medium text-gray-900 dark:text-gray-200">Prototype Development</p>
                                  <p class="text-xs text-gray-500 dark:text-gray-400">Due: May 25, 2024</p>
                              </div>
                          </div>
                          <div class="relative flex items-center gap-4">
                              <div class="z-10 h-5 w-5 rounded-full border-2 border-gray-300 dark:border-gray-600 bg-background-light dark:bg-background-dark"></div>
                              <div class="flex-1">
                                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Final Report</p>
                                  <p class="text-xs text-gray-500 dark:text-gray-400">Due: June 20, 2024</p>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      `;
  } else if (tab === "submit-idea") {
    container.innerHTML = `
              <div class="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 fade-in">
                  <h2 class="text-2xl font-bold mb-2">Submit Project Proposal</h2>
                  <p class="text-gray-500 mb-6">Propose your idea for approval by the coordinator.</p>
                
                  <form id="proposal-form" class="space-y-5">
                      <div>
                          <label class="block text-sm font-bold mb-2">Project Title</label>
                          <input type="text" class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 px-4 py-3" required placeholder="e.g. Smart Traffic System">
                      </div>
                      <div>
                          <label class="block text-sm font-bold mb-2">Description</label>
                          <textarea class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 px-4 py-3 h-32" required placeholder="Describe objectives and methodology..."></textarea>
                      </div>
                      <div>
                          <label class="block text-sm font-bold mb-2">Technology Stack</label>
                          <input type="text" class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 px-4 py-3" placeholder="React, Node.js, Python...">
                      </div>
                      <button type="submit" class="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-blue-600 transition">Submit Idea</button>
                  </form>
              </div>
          `;
          // Attach listener after rendering
          const proposalForm = document.getElementById('proposal-form');
          if (proposalForm) {
            proposalForm.addEventListener('submit', e => {
              e.preventDefault();
              showToast('Proposal Submitted!');
            });
          }
  } else if (tab === "tasks") {
    container.innerHTML = `
              <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 fade-in">
                  <div class="space-y-4">
                      <h3 class="font-bold text-lg">My Tasks</h3>
                      <div class="bg-white dark:bg-gray-800 p-4 rounded-xl border-l-4 border-yellow-500 shadow-sm cursor-pointer hover:shadow-md transition">
                          <h4 class="font-bold">Task 1: Project Proposal</h4>
                          <p class="text-sm text-gray-500">Due: Oct 25, 2024</p>
                          <span class="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded mt-2 inline-block">Pending</span>
                      </div>
                       <div class="bg-white dark:bg-gray-800 p-4 rounded-xl border-l-4 border-green-500 shadow-sm opacity-60">
                          <h4 class="font-bold">Task 0: Team Formation</h4>
                          <p class="text-sm text-gray-500">Due: Oct 10, 2024</p>
                          <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded mt-2 inline-block">Completed</span>
                      </div>
                  </div>
                
                  <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 h-fit">
                      <h3 class="font-bold text-lg mb-4">Submit Task: Project Proposal</h3>
                      <div class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl h-40 flex flex-col items-center justify-center text-gray-500 mb-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                          <span class="material-symbols-outlined text-4xl">cloud_upload</span>
                          <span class="text-sm mt-2">Drag & Drop or Click to Upload</span>
                      </div>
                      <button id="submit-task" class="w-full bg-primary text-white font-bold py-3 rounded-xl">Submit Assignment</button>
                  </div>
              </div>
          `;
          // Attach listener after rendering
          const submitTaskBtn = document.getElementById('submit-task');
          if (submitTaskBtn) {
            submitTaskBtn.addEventListener('click', () => showToast('Task Submitted Successfully'));
          }
  } else if (tab === "uploads") {
    container.innerHTML = `
          <div class="max-w-7xl mx-auto fade-in">
              <div class="flex flex-wrap justify-between gap-4 mb-8">
                  <div class="flex min-w-72 flex-col gap-2">
                      <p class="text-4xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">Project Document Upload</p>
                      <p class="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">
                          Upload your project proposal, SRS, and any other supporting documents. Please ensure files are in the correct format (PDF, DOCX) and under the size limit of 10MB.
                      </p>
                  </div>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-5 gap-8">
                  <div class="lg:col-span-3 flex flex-col gap-6">
                      <div>
                          <h2 class="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] pb-3">Required Documents</h2>
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div class="flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 px-6 py-10 bg-white dark:bg-slate-900/50 hover:border-primary dark:hover:border-primary transition-colors">
                                  <div class="text-primary bg-primary/10 p-3 rounded-full">
                                      <span class="material-symbols-outlined text-4xl">description</span>
                                  </div>
                                  <div class="flex max-w-[480px] flex-col items-center gap-1 text-center">
                                      <p class="text-slate-900 dark:text-white text-base font-bold leading-tight tracking-[-0.015em]">Project Proposal</p>
                                      <p class="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">PDF, DOCX only</p>
                                  </div>
                                  <button class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-slate-200 dark:hover:bg-slate-700">
                                      <span class="truncate">Browse File</span>
                                  </button>
                              </div>
                              <div class="flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 px-6 py-10 bg-white dark:bg-slate-900/50 hover:border-primary dark:hover:border-primary transition-colors">
                                  <div class="text-primary bg-primary/10 p-3 rounded-full">
                                      <span class="material-symbols-outlined text-4xl">source_notes</span>
                                  </div>
                                  <div class="flex max-w-[480px] flex-col items-center gap-1 text-center">
                                      <p class="text-slate-900 dark:text-white text-base font-bold leading-tight tracking-[-0.015em]">Software Requirements (SRS)</p>
                                      <p class="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">PDF, DOCX only</p>
                                  </div>
                                  <button class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-slate-200 dark:hover:bg-slate-700">
                                      <span class="truncate">Browse File</span>
                                  </button>
                              </div>
                          </div>
                      </div>
                      <div>
                          <h2 class="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] pb-3">Supporting Documents</h2>
                          <div class="flex flex-col items-center gap-6 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 px-6 py-14 bg-white dark:bg-slate-900/50 hover:border-primary dark:hover:border-primary transition-colors">
                              <div class="text-primary bg-primary/10 p-3 rounded-full">
                                  <span class="material-symbols-outlined text-5xl">upload_file</span>
                              </div>
                              <div class="flex max-w-[480px] flex-col items-center gap-2 text-center">
                                  <p class="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Upload optional files</p>
                                  <p class="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Drag & drop your files here</p>
                              </div>
                              <button class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-slate-200 dark:hover:bg-slate-700">
                                  <span class="truncate">Browse Files</span>
                              </button>
                          </div>
                      </div>
                  </div>
                  <div class="lg:col-span-2">
                      <div class="bg-white dark:bg-slate-900/50 rounded-xl p-6 h-full flex flex-col">
                          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-4">Uploaded Files (3)</h3>
                          <div class="flex-grow space-y-4">
                              <div class="flex items-center gap-4 p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
                                  <div class="text-green-500 bg-green-500/10 p-2 rounded-full">
                                      <span class="material-symbols-outlined text-2xl">task_alt</span>
                                  </div>
                                  <div class="flex-1 min-w-0">
                                      <p class="text-sm font-semibold truncate text-slate-800 dark:text-slate-200">Project_Proposal_v2.pdf</p>
                                      <p class="text-xs text-slate-500 dark:text-slate-400">4.2 MB</p>
                                  </div>
                                  <button class="text-slate-500 hover:text-error dark:text-slate-400 dark:hover:text-error">
                                      <span class="material-symbols-outlined text-2xl">delete</span>
                                  </button>
                              </div>
                              <div class="flex flex-col gap-2 p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
                                  <div class="flex items-center gap-4">
                                      <div class="text-primary bg-primary/10 p-2 rounded-full">
                                          <span class="material-symbols-outlined text-2xl">draft</span>
                                      </div>
                                      <div class="flex-1 min-w-0">
                                          <p class="text-sm font-semibold truncate text-slate-800 dark:text-slate-200">SRS_Final_Draft.docx</p>
                                          <p class="text-xs text-slate-500 dark:text-slate-400">Uploading... 65%</p>
                                      </div>
                                      <button class="text-slate-500 hover:text-error dark:text-slate-400 dark:hover:text-error">
                                          <span class="material-symbols-outlined text-2xl">cancel</span>
                                      </button>
                                  </div>
                                  <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                                      <div class="bg-primary h-1.5 rounded-full" style="width: 65%"></div>
                                  </div>
                              </div>
                              <div class="flex flex-col gap-2 p-3 rounded-lg bg-red-500/10 dark:bg-red-500/20 border border-error/50">
                                  <div class="flex items-center gap-4">
                                      <div class="text-error bg-error/10 p-2 rounded-full">
                                          <span class="material-symbols-outlined text-2xl">error</span>
                                      </div>
                                      <div class="flex-1 min-w-0">
                                          <p class="text-sm font-semibold truncate text-slate-800 dark:text-slate-200">User_Research_Data.zip</p>
                                          <p class="text-xs text-error dark:text-red-400">Upload failed: File size too large</p>
                                      </div>
                                      <button class="text-slate-500 hover:text-error dark:text-slate-400 dark:hover:text-error">
                                          <span class="material-symbols-outlined text-2xl">delete</span>
                                      </button>
                                  </div>
                              </div>
                          </div>
                          <div class="mt-6">
                              <button class="w-full flex items-center justify-center rounded-lg h-12 px-6 bg-primary text-white text-base font-bold hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed">
                                  Submit All Documents
                              </button>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      `;
  } else if (tab === "notifications") {
    container.innerHTML = `
        <div class="max-w-4xl mx-auto fade-in">
            <div class="flex items-center justify-between mb-8">
                <h2 class="text-3xl font-bold">Alerts & Notifications</h2>
                <button class="text-sm text-primary font-bold hover:underline">Mark all as read</button>
            </div>
          
            <div class="space-y-4">
                <div class="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 flex items-start gap-4">
                    <div class="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined">check_circle</span>
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-start">
                            <h3 class="font-bold text-gray-900 dark:text-white">Proposal Approved</h3>
                            <span class="text-xs text-gray-500">2 hours ago</span>
                        </div>
                        <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">Your project proposal "AI Performance Predictor" has been approved by the coordinator.</p>
                    </div>
                    <div class="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                </div>
                <div class="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 flex items-start gap-4">
                    <div class="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined">warning</span>
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-start">
                            <h3 class="font-bold text-gray-900 dark:text-white">Submission Deadline Approaching</h3>
                            <span class="text-xs text-gray-500">5 hours ago</span>
                        </div>
                        <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">The deadline for "Literature Review" is tomorrow at 11:59 PM.</p>
                    </div>
                     <div class="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                </div>
                <div class="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 flex items-start gap-4">
                    <div class="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined">comment</span>
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-start">
                            <h3 class="font-bold text-gray-900 dark:text-white">New Comment on Task</h3>
                            <span class="text-xs text-gray-500">1 day ago</span>
                        </div>
                        <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">Supervisor Dr. Turing commented on "System Design Document".</p>
                    </div>
                </div>
            </div>
        </div>
    `;
  } else {
    container.innerHTML = `<div class="text-center mt-20 text-gray-500">Content for ${tab} not implemented in this demo.</div>`;
  }
}
export { renderStudentContent };