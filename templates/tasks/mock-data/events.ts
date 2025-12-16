export interface Event {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  date: string;
  participants: string[];
  meetingLink?: string;
  timezone?: string;
  type?: "content" | "event" | "meeting";
}

const gridxEvents: Event[] = [
  // Q4 2025 Key Events
  {
    id: "evt-oct-1",
    title: "🎃 Halloween Afterwork @ Taste",
    startTime: "18:00",
    endTime: "23:00",
    date: "2025-10-31",
    participants: ["user1", "user2", "user3"],
    type: "event",
  },
  {
    id: "evt-nov-1",
    title: "🛍️ Black Friday Week Launch",
    startTime: "09:00",
    endTime: "10:00",
    date: "2025-11-24",
    participants: ["user1", "user4"],
    type: "event",
  },
  {
    id: "evt-dec-1",
    title: "🎄 Xmas Guide Release",
    startTime: "10:00",
    endTime: "11:00",
    date: "2025-12-15",
    participants: ["user2", "user3"],
    type: "content",
  },

  // Jan 2026 - Content Calendar
  {
    id: "evt-jan-1",
    title: "🚀 Trilogie Vidéo Premiere",
    startTime: "19:00",
    endTime: "21:00",
    date: "2026-01-15",
    participants: ["all"],
    type: "event",
  },
  {
    id: "evt-jan-2",
    title: "🎥 Shoot: Adrenaline Series",
    startTime: "14:00",
    endTime: "18:00",
    date: "2026-01-10",
    participants: ["user1", "videographer"],
    type: "content",
  },
  {
    id: "evt-jan-3",
    title: "🎥 Shoot: Lifestyle POV",
    startTime: "10:00",
    endTime: "14:00",
    date: "2026-01-12",
    participants: ["user2", "influencer"],
    type: "content",
  },

  // Recurring Content (Sample for Jan 2026)
  {
    id: "tiktok-jan-1",
    title: "🎵 TikTok: Trending Sound #1",
    startTime: "18:00",
    endTime: "18:15",
    date: "2026-01-05",
    participants: ["user3"],
    type: "content",
  },
  {
    id: "reel-jan-1",
    title: "📱 Reel: Hidden Gems",
    startTime: "12:00",
    endTime: "12:15",
    date: "2026-01-06",
    participants: ["user3"],
    type: "content",
  },
  {
    id: "tiktok-jan-2",
    title: "🎵 TikTok: Car Showcase",
    startTime: "18:00",
    endTime: "18:15",
    date: "2026-01-06",
    participants: ["user3"],
    type: "content",
  },
  {
    id: "tiktok-jan-3",
    title: "🎵 TikTok: Food Hall Tour",
    startTime: "18:00",
    endTime: "18:15",
    date: "2026-01-07",
    participants: ["user3"],
    type: "content",
  },
  {
    id: "reel-jan-2",
    title: "📱 Reel: Chef Interview",
    startTime: "12:00",
    endTime: "12:15",
    date: "2026-01-08",
    participants: ["user3"],
    type: "content",
  },
  {
    id: "tiktok-jan-4",
    title: "🎵 TikTok: ASMR Unboxing",
    startTime: "18:00",
    endTime: "18:15",
    date: "2026-01-08",
    participants: ["user3"],
    type: "content",
  },
  {
    id: "tiktok-jan-5",
    title: "🎵 TikTok: Weekend Vibes",
    startTime: "18:00",
    endTime: "18:15",
    date: "2026-01-09",
    participants: ["user3"],
    type: "content",
  },
];

export const events: Event[] = gridxEvents;
