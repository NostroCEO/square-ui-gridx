import { Label, labels } from "./management-labels";
import { Status, statuses } from "./management-statuses";
import { User, users } from "./management-users";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  assignees: User[];
  labels: Label[];
  date?: string;
  comments: number;
  attachments: number;
  links: number;
  progress: { completed: number; total: number };
  priority: "low" | "medium" | "high" | "urgent" | "no-priority";
}

export const tasks: Task[] = [
  // Backlog
  {
    id: "1",
    title: "Audit Social Media Accounts",
    description: "Analyze current Instagram performance and identify gaps vs TikTok potential",
    status: statuses[0], // backlog
    assignees: [users[1]],
    labels: [labels[2]], // Documentation/Strategy
    date: "Dec 20",
    comments: 2,
    attachments: 1,
    links: 3,
    progress: { completed: 0, total: 3 },
    priority: "high",
  },
  {
    id: "2",
    title: "Define TikTok Content Strategy",
    description: "Outline content pillars: Adrenaline, Lifestyle, Business & Chill",
    status: statuses[0], // backlog
    assignees: [users[1], users[2]],
    labels: [labels[0]], // Design/Creative
    date: "Dec 22",
    comments: 5,
    attachments: 2,
    links: 1,
    progress: { completed: 0, total: 5 },
    priority: "urgent",
  },
  {
    id: "3",
    title: "Setup HubSpot Workflows",
    description: "Configure Zapier automation for lead generation from Meta Ads",
    status: statuses[0], // backlog
    assignees: [users[3]],
    labels: [labels[2]], // Tech
    date: "Dec 25",
    comments: 0,
    attachments: 0,
    links: 2,
    progress: { completed: 0, total: 4 },
    priority: "high",
  },

  // To-do
  {
    id: "4",
    title: "Create TikTok Account @GridX",
    description: "Secure handle, setup bio, linktree, and profile picture",
    status: statuses[1], // to-do
    assignees: [users[1]],
    labels: [labels[0]],
    date: "Jan 02",
    comments: 1,
    attachments: 0,
    links: 0,
    progress: { completed: 0, total: 2 },
    priority: "urgent",
  },
  {
    id: "5",
    title: "Film 'Adrenaline' Series Ep 1",
    description: "Shoot high-intensity car content at Motorworld",
    status: statuses[1], // to-do
    assignees: [users[1], users[0]],
    labels: [labels[0]],
    date: "Jan 05",
    comments: 3,
    attachments: 1,
    links: 0,
    progress: { completed: 0, total: 1 },
    priority: "high",
  },
  {
    id: "6",
    title: "Interview Chef for Food Hall",
    description: "Vertical format interview for 'Humanisation du Contenu' pillar",
    status: statuses[1], // to-do
    assignees: [users[2]],
    labels: [labels[0]],
    date: "Jan 07",
    comments: 0,
    attachments: 0,
    links: 0,
    progress: { completed: 0, total: 1 },
    priority: "medium",
  },

  // In Progress
  {
    id: "7",
    title: "Meta Ads Campaign Setup Q1",
    description: "Setup campaigns for 'Black Friday' and 'Xmas Guide'",
    status: statuses[2], // in-progress
    assignees: [users[1], users[3]],
    labels: [labels[1]], // Marketing/Ads
    date: "Dec 18",
    comments: 8,
    attachments: 4,
    links: 2,
    progress: { completed: 2, total: 5 },
    priority: "urgent",
  },
  {
    id: "8",
    title: "Cross-pollination Strategy Design",
    description: "Design user journey from Auto content to Food/Fashion",
    status: statuses[2], // in-progress
    assignees: [users[0], users[2]],
    labels: [labels[2]],
    date: "Dec 19",
    comments: 4,
    attachments: 2,
    links: 1,
    progress: { completed: 1, total: 3 },
    priority: "high",
  },

  // Technical Review
  {
    id: "9",
    title: "Review AI Lead Scoring Logic",
    description: "Validate ChatGPT API integration for B2B lead scoring",
    status: statuses[3], // technical-review
    assignees: [users[3]],
    labels: [labels[2]],
    date: "Dec 15",
    comments: 12,
    attachments: 3,
    links: 5,
    progress: { completed: 3, total: 4 },
    priority: "medium",
  },

  // Completed
  {
    id: "10",
    title: "GridX Branding Guidelines",
    description: "Finalize visual identity for 2026 digital transformation",
    status: statuses[5], // completed
    assignees: [users[0]],
    labels: [labels[0]],
    date: "Nov 30",
    comments: 2,
    attachments: 5,
    links: 1,
    progress: { completed: 1, total: 1 },
    priority: "low",
  },
];

export function groupTasksByStatus(tasks: Task[]): Record<string, Task[]> {
  return tasks.reduce<Record<string, Task[]>>((acc, task) => {
    const statusId = task.status.id;

    if (!acc[statusId]) {
      acc[statusId] = [];
    }

    acc[statusId].push(task);

    return acc;
  }, {});
}
