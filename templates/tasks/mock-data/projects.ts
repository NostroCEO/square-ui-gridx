export type Priority = "high" | "medium" | "low";

export type ProjectStatus = "not-started" | "in-progress" | "completed";

export interface Project {
  id: string;
  title: string;
  startDate: Date;
  endDate: Date;
  priority: Priority;
  status: ProjectStatus;
  assignedUsers: string[];
  color: string;
}

const colors = [
  "blue",
  "orange",
  "yellow",
  "purple",
  "red",
  "green",
  "pink",
  "indigo",
  "cyan",
] as const;
const priorities: Priority[] = ["high", "medium", "low"];

function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

function getRandomPriority(): Priority {
  return priorities[Math.floor(Math.random() * priorities.length)];
}

function generateUsers(count: number) {
  return Array.from({ length: count }, (_, i) => `user${i + 1}`);
}

const projectTitles = [
  "Review and Update Job",
  "Update Employee Record",
  "Project Management",
  "Exchange Website Design",
  "HR Management",
  "UI Design",
  "Product Design",
  "Database Migration",
  "API Integration",
  "Security Audit",
  "Performance Optimization",
  "User Testing",
  "Documentation Update",
  "Feature Implementation",
  "Bug Fixes",
  "Deployment Preparation",
  "Client Presentation",
  "Code Review",
  "Training Session",
  "System Maintenance",
  "Mobile App Development",
  "Backend Refactoring",
  "Frontend Optimization",
  "Data Analysis",
  "Customer Support",
  "Marketing Campaign",
  "Sales Report",
  "Inventory Management",
  "Quality Assurance",
  "DevOps Setup",
  "Cloud Migration",
  "Network Security",
  "Content Management",
  "E-commerce Platform",
  "Analytics Dashboard",
];

function generateProjectsForWeek(weekStart: Date): Project[] {
  const projectsForWeek: Project[] = [];
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);

  const numProjects = 6 + Math.floor(Math.random() * 10);

  for (let i = 0; i < numProjects; i++) {
    const dayOffset = Math.floor(Math.random() * 6);
    const duration = 2 + Math.floor(Math.random() * 5);
    const startDay = new Date(weekStart);
    startDay.setDate(startDay.getDate() + dayOffset);
    const endDay = new Date(startDay);
    endDay.setDate(endDay.getDate() + duration - 1);

    if (endDay <= weekEnd) {
      projectsForWeek.push({
        id: `proj-${weekStart.getTime()}-${i}`,
        title: projectTitles[Math.floor(Math.random() * projectTitles.length)],
        startDate: startDay,
        endDate: endDay,
        priority: getRandomPriority(),
        status: "in-progress",
        assignedUsers: generateUsers(2 + Math.floor(Math.random() * 7)),
        color: getRandomColor(),
      });
    }
  }

  return projectsForWeek;
}

function getWeekStart(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
}

function generateProjectsForDateRange(
  startDate: Date,
  endDate: Date
): Project[] {
  const allProjects: Project[] = [];
  const startWeek = getWeekStart(startDate);
  const endWeek = getWeekStart(endDate);

  let currentWeek = new Date(startWeek);

  while (currentWeek <= endWeek) {
    const weekProjects = generateProjectsForWeek(currentWeek);
    allProjects.push(...weekProjects);

    currentWeek = new Date(currentWeek);
    currentWeek.setDate(currentWeek.getDate() + 7);
  }

  return allProjects;
}

const startDate = new Date(2025, 0, 1);
const endDate = new Date(2026, 11, 31);

const gridxProjects: Project[] = [
  {
    id: "gridx-1",
    title: "Lancement Galleria 610",
    startDate: new Date(2025, 9, 1), // Oct 2025
    endDate: new Date(2025, 10, 30), // Nov 2025
    priority: "high",
    status: "completed",
    assignedUsers: ["user1", "user2"],
    color: "red",
  },
  {
    id: "gridx-2",
    title: "Ouverture NOTO Hotel",
    startDate: new Date(2025, 8, 15), // Sep 2025
    endDate: new Date(2025, 10, 1), // Nov 2025
    priority: "high",
    status: "completed",
    assignedUsers: ["user3", "user4"],
    color: "purple",
  },
  {
    id: "gridx-3",
    title: "Taste Food Hall Launch",
    startDate: new Date(2025, 8, 1), // Sep 2025
    endDate: new Date(2025, 9, 15), // Oct 2025
    priority: "medium",
    status: "completed",
    assignedUsers: ["user1", "user3"],
    color: "orange",
  },
  {
    id: "gridx-4",
    title: "Trilogie Vidéo: Adrenaline",
    startDate: new Date(2025, 11, 1), // Dec 2025
    endDate: new Date(2026, 0, 31), // Jan 2026
    priority: "high",
    status: "in-progress",
    assignedUsers: ["user1"],
    color: "red",
  },
  {
    id: "gridx-5",
    title: "Trilogie Vidéo: Lifestyle",
    startDate: new Date(2025, 11, 15), // Dec 2025
    endDate: new Date(2026, 1, 15), // Feb 2026
    priority: "medium",
    status: "in-progress",
    assignedUsers: ["user2"],
    color: "pink",
  },
  {
    id: "gridx-6",
    title: "Trilogie Vidéo: Business & Chill",
    startDate: new Date(2026, 0, 1), // Jan 2026
    endDate: new Date(2026, 1, 28), // Feb 2026
    priority: "low",
    status: "not-started",
    assignedUsers: ["user3"],
    color: "blue",
  },
  {
    id: "gridx-7",
    title: "Campagnes Meta Ads Q1",
    startDate: new Date(2025, 11, 1), // Dec 2025
    endDate: new Date(2026, 2, 31), // Mar 2026
    priority: "high",
    status: "in-progress",
    assignedUsers: ["user1", "user4"],
    color: "cyan",
  },
  {
    id: "gridx-8",
    title: "Lead Gen Automation Setup",
    startDate: new Date(2025, 11, 10), // Dec 2025
    endDate: new Date(2026, 0, 15), // Jan 2026
    priority: "medium",
    status: "in-progress",
    assignedUsers: ["user2", "user3"],
    color: "green",
  },
];

export const projects: Project[] = [
  ...gridxProjects,
  ...generateProjectsForDateRange(startDate, endDate).slice(0, 10), // Add some filler projects
];
