const employees = [
  {
    id: 1,
    firstName: "Ali",
    email: "employee1@example.com",
    password: "123",

    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Login Page",
        taskDescription: "Create a responsive login page using React.",
        taskDate: "2026-12-15",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar",
        taskDescription: "Resolve navbar alignment issues.",
        taskDate: "2026-12-10",
        category: "Bug Fix",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Connect product API with frontend.",
        taskDate: "2026-12-08",
        category: "API",
      },
    ],
  },

  {
    id: 2,
    firstName: "Ahmed",
    email: "employee2@example.com",
    password: "123",

    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Dashboard Design",
        taskDescription: "Design admin dashboard UI.",
        taskDate: "2026-12-16",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Footer Update",
        taskDescription: "Update footer links.",
        taskDate: "2026-12-11",
        category: "Development",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Dark Mode",
        taskDescription: "Implement dark mode toggle.",
        taskDate: "2026-12-18",
        category: "Feature",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Payment API",
        taskDescription: "Integrate payment gateway.",
        taskDate: "2026-12-09",
        category: "API",
      },
    ],
  },

  {
    id: 3,
    firstName: "Hamza",
    email: "employee3@example.com",
    password: "123",

    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Profile Page",
        taskDescription: "Develop user profile page.",
        taskDate: "2026-12-17",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Optimize Images",
        taskDescription: "Compress website images.",
        taskDate: "2026-12-12",
        category: "Performance",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Search Feature",
        taskDescription: "Implement product search.",
        taskDate: "2026-12-19",
        category: "Feature",
      },
    ],
  },

  {
    id: 4,
    firstName: "Usman",
    email: "employee4@example.com",
    password: "123",

    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Landing Page",
        taskDescription: "Create landing page UI.",
        taskDate: "2026-12-15",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "SEO Fixes",
        taskDescription: "Improve page SEO.",
        taskDate: "2026-12-07",
        category: "SEO",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy Website",
        taskDescription: "Deploy project to Netlify.",
        taskDate: "2026-12-06",
        category: "Deployment",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Contact Form",
        taskDescription: "Create contact form validation.",
        taskDate: "2026-12-18",
        category: "Development",
      },
    ],
  },

  {
    id: 5,
    firstName: "Bilal",
    email: "employee5@example.com",
    password: "123",

    taskNumber: {
      active: 3,
      newTask: 2,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Authentication",
        taskDescription: "Implement JWT authentication.",
        taskDate: "2026-12-20",
        category: "Backend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Database Setup",
        taskDescription: "Create MongoDB collections.",
        taskDate: "2026-12-05",
        category: "Database",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "REST API",
        taskDescription: "Create CRUD APIs.",
        taskDate: "2026-12-21",
        category: "Backend",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Email Service",
        taskDescription: "Configure email notifications.",
        taskDate: "2026-12-08",
        category: "Service",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Unit Testing",
        taskDescription: "Write Jest test cases.",
        taskDate: "2026-12-22",
        category: "Testing",
      },
    ],
  },
];

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];

  export const setLocalStorage = () =>{
     localStorage.setItem("employees", JSON.stringify(employees))
     localStorage.setItem("admin",JSON.stringify(admin))
}

export const getLocalStorage = () =>{
     const admin = JSON.parse(localStorage.getItem('admin'))
     const employees = JSON.parse(localStorage.getItem('employees'))
     return {admin,employees}
       
     
}