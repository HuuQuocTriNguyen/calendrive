import { icons } from "./icons";

/* =========================
   TYPES
========================= */

export type UserRole =
  | "student"
  | "teacher"
  | "admin";

export type LessonStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Lesson {
  id: string;

  time: string;

  title: string;

  teacher: string;

  student: string;

  vehicle: string;

  location: string;

  status: LessonStatus;
}

export interface LessonGroup {
  day: string;

  lessons: Lesson[];
}

/* =========================
   TABS
========================= */

export const studentTabs = [
  {
    name: "home",
    title: "Trang chủ",
    icon: icons.home,
  },

  {
    name: "booking",
    title: "Lịch học",
    icon: icons.booking,
  },

  {
    name: "progress",
    title: "Tiến độ",
    icon: icons.progress,
  },

  {
    name: "setting",
    title: "Cài đặt",
    icon: icons.setting,
  },
];

export const teacherTabs = [
  {
    name: "home",
    title: "Trang chủ",
    icon: icons.home,
  },

  {
    name: "booking",
    title: "Lịch dạy",
    icon: icons.booking,
  },

  {
    name: "progress",
    title: "Ghi chú",
    icon: icons.progress,
  },

  {
    name: "setting",
    title: "Cài đặt",
    icon: icons.setting,
  },
];
