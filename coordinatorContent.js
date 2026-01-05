import { state } from "./state.js";
import { showToast } from "./utils.js";

function renderCoordinatorContent() {
  const container = document.getElementById("content-area");
  const tab = state.activeTab;
  if (tab === "dashboard") {
    container.innerHTML = `
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 fade-in">
                  <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                      <p class="text-sm text-gray-500">Pending Proposals</p>
                      <p class="text-3xl font-bold">12</p>
                  </div>
                  <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                      <p class="text-sm text-gray-500">Active Projects</p>
                      <p class="text-3xl font-bold">85</p>
                  </div>
                  <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                      <p class="text-sm text-gray-500">Students Enrolled</p>
                      <p class="text-3xl font-bold">240</p>
                  </div>
                  <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                      <p class="text-sm text-gray-500">Unassigned Groups</p>
                      <p class="text-3xl font-bold text-red-500">8</p>
                  </div>
              </div>
              <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden fade-in">
                  <div class="p-6 border-b border-gray-200 dark:border-gray-700">
                      <h3 class="font-bold text-lg">Recent Activities</h3>
                  </div>
                  <table class="w-full text-left">
                      <thead class="bg-gray-50 dark:bg-gray-700/50">
                          <tr>
                              <th class="px-6 py-3 text-xs font-bold uppercase text-gray-500">Activity</th>
                              <th class="px-6 py-3 text-xs font-bold uppercase text-gray-500">User</th>
                              <th class="px-6 py-3 text-xs font-bold uppercase text-gray-500">Time</th>
                          </tr>
                      </thead>
                      <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                          <tr>
                              <td class="px-6 py-4">Submitted Proposal: AI Chatbot</td>
                              <td class="px-6 py-4">Group Alpha</td>
                              <td class="px-6 py-4 text-gray-500">10 mins ago</td>
                          </tr>
                           <tr>
                              <td class="px-6 py-4">Uploaded Final Report</td>
                              <td class="px-6 py-4">Group Delta</td>
                              <td class="px-6 py-4 text-gray-500">1 hour ago</td>
                          </tr>
                      </tbody>
                  </table>
              </div>
          `;
  } else if (tab === "review-ideas") {
    container.innerHTML = `
              <div class="space-y-6 max-w-4xl mx-auto fade-in">
                  <div class="flex justify-between items-center">
                       <h2 class="text-2xl font-bold">Project Idea Review</h2>
                       <span class="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">3 Pending</span>
                  </div>
                 
                  <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                      <div class="flex justify-between items-start mb-4">
                          <div>
                              <h3 class="text-xl font-bold">Campus Navigation AR App</h3>
                              <p class="text-sm text-gray-500">Submitted by: Jane Smith (ID: 67890)</p>
                          </div>
                          <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold">New</span>
                      </div>
                      <div class="space-y-2 mb-6">
                          <p class="text-sm"><span class="font-bold">Tech Stack:</span> Swift, ARKit, Node.js</p>
                          <p class="text-sm text-gray-600 dark:text-gray-300">An augmented reality mobile application to help new students navigate the campus...</p>
                      </div>
                      <div class="flex gap-3">
                          <button onclick="showToast('Project Accepted')" class="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-bold">Accept</button>
                          <button onclick="showToast('Revisions Requested', 'error')" class="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-bold">Request Changes</button>
                          <button onclick="showToast('Project Rejected', 'error')" class="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-bold">Reject</button>
                      </div>
                  </div>
                   <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                      <div class="flex justify-between items-start mb-4">
                          <div>
                              <h3 class="text-xl font-bold">Blockchain Voting System</h3>
                              <p class="text-sm text-gray-500">Submitted by: Mike Ross (ID: 11223)</p>
                          </div>
                      </div>
                      <div class="space-y-2 mb-6">
                          <p class="text-sm text-gray-600 dark:text-gray-300">A decentralized voting system ensuring transparency and security...</p>
                      </div>
                      <div class="flex gap-3">
                          <button class="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-bold">Accept</button>
                          <button class="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-bold">Request Changes</button>
                          <button class="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-bold">Reject</button>
                      </div>
                  </div>
              </div>
          `;
  } else if (tab === "assign-tasks") {
    container.innerHTML = `
              <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 fade-in">
                  <div class="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 h-fit">
                      <h3 class="font-bold text-lg mb-4">Create New Task</h3>
                      <form class="space-y-4" onsubmit="event.preventDefault(); showToast('Task Assigned to Groups');">
                          <input type="text" placeholder="Task Name" class="w-full rounded-lg bg-transparent border-gray-300 dark:border-gray-600">
                          <textarea placeholder="Description..." class="w-full rounded-lg bg-transparent border-gray-300 dark:border-gray-600 h-24"></textarea>
                          <input type="date" class="w-full rounded-lg bg-transparent border-gray-300 dark:border-gray-600">
                          <div>
                              <label class="text-xs font-bold uppercase text-gray-500">Assign To</label>
                              <select class="w-full rounded-lg bg-transparent border-gray-300 dark:border-gray-600 mt-1">
                                  <option>All Groups</option>
                                  <option>Group A</option>
                                  <option>Group B</option>
                              </select>
                          </div>
                          <button class="w-full bg-primary text-white py-2 rounded-lg font-bold">Assign Task</button>
                      </form>
                  </div>
                  <div class="lg:col-span-2 space-y-4">
                       <h3 class="font-bold text-lg">Active Assignments</h3>
                       <div class="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 flex justify-between items-center">
                          <div>
                              <h4 class="font-bold">Proposal Submission</h4>
                              <p class="text-sm text-gray-500">Deadline: Oct 25, 2023</p>
                          </div>
                          <button class="text-red-500"><span class="material-symbols-outlined">delete</span></button>
                       </div>
                        <div class="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 flex justify-between items-center">
                          <div>
                              <h4 class="font-bold">Literature Review</h4>
                              <p class="text-sm text-gray-500">Deadline: Nov 10, 2023</p>
                          </div>
                          <button class="text-red-500"><span class="material-symbols-outlined">delete</span></button>
                       </div>
                  </div>
              </div>
          `;
  } else if (tab === "announcements") {
    container.innerHTML = `
        <div class="max-w-7xl mx-auto fade-in">
          <div class="mb-8">
            <h1 class="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Manage Announcements</h1>
            <p class="text-gray-500 dark:text-gray-400 mt-1">Create, edit, and delete announcements for all students.</p>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-1">
              <div class="p-6 bg-white dark:bg-background-dark rounded-xl border border-gray-200 dark:border-gray-800">
                <h2 class="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-5">Create New Announcement</h2>
                <form class="space-y-5">
                  <label class="flex flex-col">
                    <p class="text-gray-800 dark:text-gray-200 text-sm font-medium leading-normal pb-2">Announcement Title</p>
                    <input class="form-input flex w-full rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800/50 h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-3 text-base font-normal leading-normal" placeholder="e.g., Final Report Submission Deadline" value=""/>
                  </label>
                  <label class="flex flex-col">
                    <p class="text-gray-800 dark:text-gray-200 text-sm font-medium leading-normal pb-2">Announcement Body</p>
                    <textarea class="form-input flex w-full rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800/50 min-h-48 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-3 text-base font-normal leading-normal" placeholder="Compose your message here..."></textarea>
                  </label>
                  <button class="flex w-full items-center justify-center rounded-lg h-12 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-light dark:focus:ring-offset-background-dark focus:ring-primary" type="submit">
                                          Publish Announcement
                                        </button>
                </form>
              </div>
            </div>
            <div class="lg:col-span-2">
              <div class="flex flex-col space-y-6">
                <h2 class="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Published Announcements</h2>
                <div class="bg-white dark:bg-background-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                  <div class="flex justify-between items-start">
                    <div>
                      <h3 class="text-lg font-bold text-gray-900 dark:text-white">Final Project Demo Schedule</h3>
                      <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Posted on Oct 26, 2023</p>
                    </div>
                    <div class="flex items-center gap-2">
                      <button class="flex items-center justify-center size-9 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
                        <span class="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button class="flex items-center justify-center size-9 rounded-lg hover:bg-destructive/10 text-destructive">
                        <span class="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </div>
                  <div class="mt-4 text-gray-600 dark:text-gray-300 prose prose-sm dark:prose-invert max-w-none">
                    <p>Please be advised that the final project demonstration schedule has been published. All student groups are required to check the attached document for their assigned time slots. Punctuality is mandatory. Any requests for changes must be submitted via the official portal by this Friday, EOD.</p>
                  </div>
                </div>
                <div class="bg-white dark:bg-background-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                  <div class="flex justify-between items-start">
                    <div>
                      <h3 class="text-lg font-bold text-gray-900 dark:text-white">Updated Report Formatting Guidelines</h3>
                      <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Posted on Oct 22, 2023</p>
                    </div>
                    <div class="flex items-center gap-2">
                      <button class="flex items-center justify-center size-9 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
                        <span class="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button class="flex items-center justify-center size-9 rounded-lg hover:bg-destructive/10 text-destructive">
                        <span class="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </div>
                  <div class="mt-4 text-gray-600 dark:text-gray-300 prose prose-sm dark:prose-invert max-w-none">
                    <p>An updated version of the final report formatting guidelines has been uploaded to the "Documents" section. Key changes include modifications to the citation style and appendix requirements. Please review these changes carefully to ensure your submissions comply with the latest standards.</p>
                  </div>
                </div>
                <div class="bg-white dark:bg-background-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                  <div class="flex justify-between items-start">
                    <div>
                      <h3 class="text-lg font-bold text-gray-900 dark:text-white">Mid-term Progress Review Sessions</h3>
                      <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Posted on Sep 15, 2023</p>
                    </div>
                    <div class="flex items-center gap-2">
                      <button class="flex items-center justify-center size-9 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
                        <span class="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button class="flex items-center justify-center size-9 rounded-lg hover:bg-destructive/10 text-destructive">
                        <span class="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </div>
                  <div class="mt-4 text-gray-600 dark:text-gray-300 prose prose-sm dark:prose-invert max-w-none">
                    <p>This is a reminder that mid-term progress review sessions with your supervisors are scheduled for next week. Please ensure your group has prepared a short presentation outlining your progress, challenges, and next steps. Check your email for your specific schedule.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    `;
  } else if (tab === "manage-groups") {
    container.innerHTML = `
      <div class="flex flex-col flex-1 py-8 gap-8 fade-in">
        <div class="flex flex-wrap justify-between items-start gap-4 px-4 sm:px-6 lg:px-8">
          <div class="flex min-w-72 flex-col gap-2">
            <p class="text-slate-800 dark:text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">Group Management</p>
            <p class="text-slate-500 dark:text-gray-400 text-base font-normal leading-normal">Create, view, edit, and delete student groups.</p>
          </div>
          <button class="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
            <span class="truncate">Create New Group</span>
          </button>
        </div>
        <div class="px-4 sm:px-6 lg:px-8">
          <label class="flex flex-col min-w-40 h-12 w-full max-w-lg">
            <div class="flex w-full flex-1 items-stretch rounded-lg h-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
              <div class="text-slate-500 dark:text-slate-400 flex border-none items-center justify-center pl-4 rounded-l-lg border-r-0">
                <span class="material-symbols-outlined text-2xl">search</span>
              </div>
              <input class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-800 dark:text-white focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-slate-500 dark:placeholder:text-slate-400 px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="Search for a group or student" value=""/>
            </div>
          </label>
        </div>
        <div class="px-4 sm:px-6 lg:px-8 py-3 @container">
          <div class="flex overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <table class="flex-1 w-full text-left">
              <thead class="border-b border-slate-200 dark:border-slate-800">
                <tr class="bg-white dark:bg-slate-900">
                  <th class="table-col-group px-4 py-3 text-left text-slate-800 dark:text-slate-200 w-1/4 text-sm font-medium leading-normal">Group Name</th>
                  <th class="table-col-members px-4 py-3 text-left text-slate-800 dark:text-slate-200 w-1/3 text-sm font-medium leading-normal">Members</th>
                  <th class="table-col-id px-4 py-3 text-left text-slate-800 dark:text-slate-200 w-1/4 text-sm font-medium leading-normal">Unique ID</th>
                  <th class="table-col-actions px-4 py-3 text-left text-slate-500 dark:text-slate-400 w-auto text-sm font-medium leading-normal">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td class="h-[72px] px-4 py-2 text-slate-800 dark:text-slate-200 text-sm font-normal leading-normal">InnovateX</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Sarah Chen, John Doe, Emily Carter</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">FYP-IX-A1B2</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-bold leading-normal tracking-[0.015em]">
                    <div class="flex items-center gap-2">
                      <button class="p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
                        <span class="material-symbols-outlined text-xl">visibility</span>
                      </button>
                      <button class="p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
                        <span class="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button class="p-2 rounded-md hover:bg-red-500/10 hover:text-red-500 transition-colors">
                        <span class="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td class="h-[72px] px-4 py-2 text-slate-800 dark:text-slate-200 text-sm font-normal leading-normal">QuantumLeap</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Michael Rodriguez, Jessica Wong</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">FYP-QL-C3D4</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-bold leading-normal tracking-[0.015em]">
                    <div class="flex items-center gap-2">
                      <button class="p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
                        <span class="material-symbols-outlined text-xl">visibility</span>
                      </button>
                      <button class="p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
                        <span class="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button class="p-2 rounded-md hover:bg-red-500/10 hover:text-red-500 transition-colors">
                        <span class="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td class="h-[72px] px-4 py-2 text-slate-800 dark:text-slate-200 text-sm font-normal leading-normal">DataWizards</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">David Smith, Amanda Miller, Chris Brown</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">FYP-DW-E5F6</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-bold leading-normal tracking-[0.015em]">
                    <div class="flex items-center gap-2">
                      <button class="p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
                        <span class="material-symbols-outlined text-xl">visibility</span>
                      </button>
                      <button class="p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
                        <span class="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button class="p-2 rounded-md hover:bg-red-500/10 hover:text-red-500 transition-colors">
                        <span class="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td class="h-[72px] px-4 py-2 text-slate-800 dark:text-slate-200 text-sm font-normal leading-normal">CodeCrafters</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Robert Johnson, Laura Wilson, James Davis</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">FYP-CC-G7H8</td>
                  <td class="h-[72px] px-4 py-2 text-slate-500 dark:text-slate-400 text-sm font-bold leading-normal tracking-[0.015em]">
                    <div class="flex items-center gap-2">
                      <button class="p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
                        <span class="material-symbols-outlined text-xl">visibility</span>
                      </button>
                      <button class="p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
                        <span class="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button class="p-2 rounded-md hover:bg-red-500/10 hover:text-red-500 transition-colors">
                        <span class="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="flex flex-col px-4 sm:px-6 lg:px-8 py-6 hidden">
          <div class="flex flex-col items-center gap-6 text-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-12">
            <div class="text-primary bg-primary/10 rounded-full p-4">
              <span class="material-symbols-outlined text-5xl">groups</span>
            </div>
            <div class="flex max-w-md flex-col items-center gap-2">
              <p class="text-slate-800 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em]">No Groups Found</p>
              <p class="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Get started by creating the first group for your students.</p>
            </div>
            <button class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
              <span class="truncate">Create New Group</span>
            </button>
          </div>
        </div>
      </div>
    `;
  } else if (tab === "plagiarism") {
    container.innerHTML = `
          <div class="max-w-7xl mx-auto fade-in">
              <div class="flex flex-wrap justify-between gap-3 mb-8">
                  <div class="flex min-w-72 flex-col gap-2">
                      <p class="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Plagiarism Check & Results</p>
                      <p class="text-[#617289] dark:text-gray-400 text-base font-normal leading-normal">Upload student files to check for plagiarism and view detailed reports.</p>
                  </div>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div class="lg:col-span-1 flex flex-col gap-6">
                      <div class="bg-white dark:bg-background-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                          <div class="flex flex-col items-center gap-6 rounded-lg border-2 border-dashed border-[#dbe0e6] dark:border-gray-700 px-6 py-14">
                              <span class="material-symbols-outlined text-4xl text-gray-400">cloud_upload</span>
                              <div class="flex max-w-[480px] flex-col items-center gap-2">
                                  <p class="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] text-center">Drag & drop files here</p>
                                  <p class="text-[#617289] dark:text-gray-400 text-sm font-normal leading-normal text-center">Supports: PDF, DOCX, TXT</p>
                              </div>
                              <button class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#f0f2f4] dark:bg-gray-800 text-[#111418] dark:text-gray-200 text-sm font-bold leading-normal tracking-[0.015em]">
                                  <span class="truncate">Browse Files</span>
                              </button>
                          </div>
                      </div>
                      <div class="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                          <h2 class="text-[#111418] dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-4">Selected Files</h2>
                          <div class="flex flex-col gap-2">
                              <div class="flex items-center gap-4 bg-transparent dark:bg-transparent px-2 py-1 rounded-md min-h-14 justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                  <div class="flex items-center gap-4 overflow-hidden">
                                      <div class="text-[#111418] dark:text-gray-300 flex items-center justify-center rounded-lg bg-[#f0f2f4] dark:bg-gray-800 shrink-0 size-10"><span class="material-symbols-outlined">draft</span></div>
                                      <p class="text-[#111418] dark:text-gray-200 text-base font-normal leading-normal flex-1 truncate">FYP_Report_JohnDoe.docx</p>
                                  </div>
                                  <div class="shrink-0">
                                      <button class="text-[#617289] dark:text-gray-400 flex size-7 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                                          <span class="material-symbols-outlined text-xl">close</span>
                                      </button>
                                  </div>
                              </div>
                              <div class="flex items-center gap-4 bg-transparent dark:bg-transparent px-2 py-1 rounded-md min-h-14 justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                  <div class="flex items-center gap-4 overflow-hidden">
                                      <div class="text-[#111418] dark:text-gray-300 flex items-center justify-center rounded-lg bg-[#f0f2f4] dark:bg-gray-800 shrink-0 size-10"><span class="material-symbols-outlined">draft</span></div>
                                      <p class="text-[#111418] dark:text-gray-200 text-base font-normal leading-normal flex-1 truncate">Thesis_Jane_Smith_Final.pdf</p>
                                  </div>
                                  <div class="shrink-0">
                                      <button class="text-[#617289] dark:text-gray-400 flex size-7 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                                          <span class="material-symbols-outlined text-xl">close</span>
                                      </button>
                                  </div>
                              </div>
                          </div>
                          <button class="flex mt-6 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em]">
                              <span class="truncate">Run Plagiarism Check</span>
                          </button>
                      </div>
                  </div>
                  <div class="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                      <div class="flex flex-col gap-8">
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div class="bg-background-light dark:bg-background-dark p-6 rounded-lg">
                                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Average Similarity Score</p>
                                  <p class="text-5xl font-extrabold text-danger">18%</p>
                                  <p class="text-sm text-gray-600 dark:text-gray-300 mt-2">High risk of plagiarism detected across the submitted files.</p>
                              </div>
                              <div class="bg-background-light dark:bg-background-dark p-6 rounded-lg flex flex-col items-center justify-center">
                                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 text-center">Originality Breakdown</p>
                                  <div class="relative w-32 h-32">
                                      <svg class="size-full" height="36" viewbox="0 0 36 36" width="36" xmlns="http://www.w3.org/2000/svg">
                                          <circle class="stroke-current text-gray-200 dark:text-gray-700" cx="18" cy="18" fill="none" r="16" stroke-width="3"></circle>
                                          <circle class="stroke-current text-primary" cx="18" cy="18" fill="none" r="16" stroke-dasharray="82 100" stroke-linecap="round" stroke-width="3" transform="rotate(-90 18 18)"></circle>
                                          <circle class="stroke-current text-danger" cx="18" cy="18" fill="none" r="16" stroke-dasharray="18 100" stroke-dashoffset="-82" stroke-linecap="round" stroke-width="3" transform="rotate(-90 18 18)"></circle>
                                      </svg>
                                      <div class="absolute inset-0 flex items-center justify-center">
                                          <span class="text-2xl font-bold text-[#111418] dark:text-white">82%</span>
                                      </div>
                                  </div>
                                  <div class="flex justify-center gap-4 mt-4 text-xs">
                                      <span class="flex items-center gap-2"><span class="size-2 rounded-full bg-primary"></span>Original</span>
                                      <span class="flex items-center gap-2"><span class="size-2 rounded-full bg-danger"></span>Similar</span>
                                  </div>
                              </div>
                          </div>
                          <div>
                              <h3 class="text-xl font-bold text-[#111418] dark:text-white mb-4">Detailed Results</h3>
                              <div class="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-800">
                                  <table class="w-full text-left text-sm">
                                      <thead class="bg-gray-50 dark:bg-gray-800/50 text-xs uppercase text-gray-700 dark:text-gray-400">
                                          <tr>
                                              <th class="px-6 py-3" scope="col">File Name</th>
                                              <th class="px-6 py-3" scope="col">Student</th>
                                              <th class="px-6 py-3" scope="col">Similarity</th>
                                              <th class="px-6 py-3" scope="col">Status</th>
                                          </tr>
                                      </thead>
                                      <tbody>
                                          <tr class="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                                              <th class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap" scope="row">FYP_Report_JohnDoe.docx</th>
                                              <td class="px-6 py-4 text-gray-600 dark:text-gray-300">John Doe</td>
                                              <td class="px-6 py-4 font-bold text-danger">25%</td>
                                              <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-danger/10 text-danger">High Risk</span></td>
                                          </tr>
                                          <tr class="bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                                              <th class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap" scope="row">Thesis_Jane_Smith_Final.pdf</th>
                                              <td class="px-6 py-4 text-gray-600 dark:text-gray-300">Jane Smith</td>
                                              <td class="px-6 py-4 font-bold text-warning">11%</td>
                                              <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning/10 text-warning">Moderate</span></td>
                                          </tr>
                                      </tbody>
                                  </table>
                              </div>
                          </div>
                      </div>`;
  }
}

export { renderCoordinatorContent };
