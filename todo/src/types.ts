export type ID = string;

export interface Due {
  date: string; // YYYY-MM-DD
  time: string | null; // HH:MM
  recurrence: string | null; // e.g. "every mon"
}
export interface Attachment {
  name: string;
  type: string;
  dataUrl: string;
}
export interface Comment {
  id: ID;
  text: string;
  createdAt: number;
  attachment?: Attachment;
}
export interface Reminder {
  id: ID;
  /** Absolute time (ms) or minutes before the due time. The site itself remembers which ones were shown. */
  at?: number;
  before?: number;
}
export interface Task {
  id: ID;
  content: string;
  description: string;
  projectId: ID;
  sectionId: ID | null;
  parentId: ID | null;
  order: number;
  priority: 1 | 2 | 3 | 4; // 1 = highest
  labels: string[]; // label names
  due: Due | null;
  deadline: string | null;
  duration: number | null; // minutes
  reminders: Reminder[];
  comments: Comment[];
  completed: boolean;
  completedAt: number | null;
  createdAt: number;
  collapsed?: boolean;
}
export type Layout = 'list' | 'board' | 'calendar' | 'table';
export interface ViewOptions {
  layout: Layout;
  groupBy: 'none' | 'date' | 'priority' | 'label' | 'project' | 'deadline';
  sortBy: 'manual' | 'date' | 'priority' | 'name' | 'added' | 'deadline' | 'project';
  sortDir: 'asc' | 'desc';
  showCompleted: boolean;
}
export interface Project {
  id: ID;
  name: string;
  color: string;
  parentId: ID | null;
  order: number;
  favorite: boolean;
  archived: boolean;
  isInbox?: boolean;
  comments: Comment[];
  collapsed?: boolean;
}
export interface Section {
  id: ID;
  projectId: ID;
  name: string;
  order: number;
  collapsed?: boolean;
}
export interface Label {
  id: ID;
  name: string;
  color: string;
  favorite: boolean;
  order: number;
}
export interface Filter {
  id: ID;
  name: string;
  query: string;
  color: string;
  favorite: boolean;
  order: number;
}
export type ActivityType = 'added' | 'completed' | 'uncompleted' | 'updated' | 'deleted' | 'commented' | 'project_added' | 'project_archived' | 'project_deleted';
export interface Activity {
  id: ID;
  at: number;
  type: ActivityType;
  text: string;
  projectId: ID | null;
  taskId: ID | null;
}
export type SoundRef = { kind: 'builtin'; id: string } | { kind: 'custom'; name: string; dataUrl: string } | { kind: 'none' };

export interface Settings {
  theme: string;
  darkMode: 'light' | 'dark' | 'auto';
  homeView: string; // route
  startOfWeek: number;
  nextWeekDay: number;
  weekendDay: number;
  smartDates: boolean;
  resetSubtasks: boolean;
  showCounts: boolean;
  swipeRight: 'complete' | 'schedule' | 'none';
  swipeLeft: 'complete' | 'schedule' | 'delete' | 'none';
  // Sounds
  soundsOn: boolean;
  soundVolume: number;
  completeSound: SoundRef;
  dailyGoalSound: SoundRef;
  weeklyGoalSound: SoundRef;
  // Productivity
  pointsOn: boolean;
  dailyGoal: number;
  weeklyGoal: number;
  daysOff: number[];
  vacation: boolean;
  celebrations: boolean;
  // Notifications
  notificationsOn: boolean;
  defaultReminderBefore: number; // minutes, -1 = none
  dailyReviewOn: boolean;
  dailyReviewTime: string;
}

export interface DataState {
  version: 1;
  tasks: Task[];
  projects: Project[];
  sections: Section[];
  labels: Label[];
  filters: Filter[];
  activity: Activity[];
  /** date (YYYY-MM-DD) -> number of completions */
  completions: Record<string, number>;
  /** dates on which the daily goal celebration/sound already ran */
  goalHit: Record<string, boolean>;
  points: number;
  pointsLog: { date: string; delta: number; reason: string }[];
  viewOptions: Record<string, ViewOptions>;
  settings: Settings;
  lastReview?: string;
  /** Random id of this copy of the data; never leaves the device. */
  device?: string;
  /** What each device added: device -> day (or "points") -> amount and last change. Totals are the sum. */
  counts?: Record<string, Record<string, { n: number; t: number }>>;
  /** Sync bookkeeping: "collection:id" (or "settings"/"viewOptions") -> last change / deletion time. */
  stamps?: Record<string, number>;
  tombs?: Record<string, number>;
}
