const state = {
  view: "auth",
  authMode: "login",
  selectedRole: "Student",
  currentUser: null,
  activeTab: "dashboard",
};
const mockData = {
  projects: [
    {
      title: "AI Performance Predictor",
      status: "In Progress",
      progress: 75,
    },
    { title: "IoT Weather Station", status: "Completed", progress: 100 },
    { title: "E-Commerce Platform", status: "Review", progress: 40 },
  ],
  announcements: [
    {
      title: "Final Report Submission",
      date: "Oct 26, 2023",
      body: "Please check the attached document.",
    },
    {
      title: "Mid-term Review",
      date: "Sep 15, 2023",
      body: "Prepare your presentations.",
    },
  ],
};
export { state, mockData };