import { state } from './state.js';

function renderSupervisorContent() {
  const container = document.getElementById("content-area");
  const tab = state.activeTab;
  if (tab === "dashboard") {
    container.innerHTML = `
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 fade-in">
                  <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between h-64">
                      <div>
                          <div class="flex justify-between items-start mb-2">
                              <h3 class="font-bold text-lg">Group A - AI Chatbot</h3>
                              <span class="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs font-bold">In Progress</span>
                          </div>
                          <p class="text-xs text-gray-500 mb-4">ID: FYP-G001</p>
                          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                              <div class="bg-primary h-2 rounded-full" style="width: 65%"></div>
                          </div>
                          <p class="text-right text-xs font-bold text-primary">65% Complete</p>
                      </div>
                      <div class="flex items-center -space-x-2 mb-4">
                          <div class="w-8 h-8 rounded-full bg-blue-400 border-2 border-white dark:border-gray-800"></div>
                          <div class="w-8 h-8 rounded-full bg-green-400 border-2 border-white dark:border-gray-800"></div>
                      </div>
                      <button class="w-full border border-gray-300 dark:border-gray-600 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-700">View Details</button>
                  </div>
                   <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between h-64">
                      <div>
                          <div class="flex justify-between items-start mb-2">
                              <h3 class="font-bold text-lg">Group B - IoT Weather</h3>
                              <span class="bg-green-100 text-green-800 px-2 py-0.5 rounded text-xs font-bold">Done</span>
                          </div>
                          <p class="text-xs text-gray-500 mb-4">ID: FYP-G002</p>
                          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                              <div class="bg-success h-2 rounded-full" style="width: 100%"></div>
                          </div>
                          <p class="text-right text-xs font-bold text-success">100% Complete</p>
                      </div>
                      <div class="flex items-center -space-x-2 mb-4">
                          <div class="w-8 h-8 rounded-full bg-red-400 border-2 border-white dark:border-gray-800"></div>
                      </div>
                      <button class="w-full border border-gray-300 dark:border-gray-600 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-700">View Details</button>
                  </div>
              </div>
          `;
  } else if (tab === "my-groups") {
    container.innerHTML = `
              <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden fade-in">
                  <table class="w-full text-left">
                      <thead class="bg-gray-50 dark:bg-gray-700/50">
                          <tr>
                              <th class="px-6 py-4 font-bold text-sm">Group Name</th>
                              <th class="px-6 py-4 font-bold text-sm">Project Title</th>
                              <th class="px-6 py-4 font-bold text-sm">Status</th>
                              <th class="px-6 py-4 font-bold text-sm">Next Deadline</th>
                              <th class="px-6 py-4 font-bold text-sm text-right">Actions</th>
                          </tr>
                      </thead>
                      <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                          <tr>
                              <td class="px-6 py-4">Group Alpha</td>
                              <td class="px-6 py-4">AI Chatbot</td>
                              <td class="px-6 py-4"><span class="text-yellow-600 font-bold text-xs bg-yellow-100 px-2 py-1 rounded">Dev Phase</span></td>
                              <td class="px-6 py-4 text-sm">Oct 20, 2023</td>
                              <td class="px-6 py-4 text-right"><button class="text-primary font-bold text-sm">Manage</button></td>
                          </tr>
                          <tr>
                              <td class="px-6 py-4">Group Beta</td>
                              <td class="px-6 py-4">Blockchain Voting</td>
                              <td class="px-6 py-4"><span class="text-green-600 font-bold text-xs bg-green-100 px-2 py-1 rounded">Testing</span></td>
                              <td class="px-6 py-4 text-sm">Nov 01, 2023</td>
                              <td class="px-6 py-4 text-right"><button class="text-primary font-bold text-sm">Manage</button></td>
                          </tr>
                      </tbody>
                  </table>
              </div>
          `;
  } else {
    container.innerHTML = `<div class="text-center mt-20 text-gray-500">Supervisor content for ${tab} placeholder.</div>`;
  }
}
export { renderSupervisorContent };