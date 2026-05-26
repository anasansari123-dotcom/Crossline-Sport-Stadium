import type {
  BallStock,
  BallTransaction,
  Booking,
  Customer,
  LiveStream,
  TimeSlot,
} from "./types";
import { galleryMedia, youtube } from "./media";

export const ADVANCE_PERCENTAGE = 25;

export const stadiumInfo = {
  name: "Crossline Cricket Stadium & Sports Academy",
  tagline: "Where Champions Are Made",
  address:
    "Near Railway Crossing, Adjacent NH 58, Sandhawali, Muzaffarnagar, Uttar Pradesh, India",
  addressShort: "Sandhawali, Muzaffarnagar, UP — Adjacent NH 58",
  email: "info@crosslinecricket.com",
  hours: "6:00 AM – 11:00 PM (Daily)",
  capacity: "Full Ground · 22 Players",
};

/** Primary contact for tel: links (first in list) */
export const stadiumContacts = [
  { name: "Zuhair Abbas", phone: "7500000110", tel: "+917500000110" },
  { name: "Nafse Ali", phone: "8908110786", tel: "+918908110786" },
  { name: "Bobby", phone: "9997001786", tel: "+919997001786" },
  { name: "Salman", phone: "7248487575", tel: "+917248487575" },
  { name: "Naeem", phone: "9058737373", tel: "+919058737373" },
] as const;

export const primaryPhone = stadiumContacts[0];

export const timeSlots: TimeSlot[] = [
  { id: "morning", label: "Morning Session", start: "06:00", end: "10:00", price: 4500, available: true },
  { id: "day", label: "Day Session", start: "10:00", end: "14:00", price: 5500, available: true },
  { id: "afternoon", label: "Afternoon Session", start: "14:00", end: "18:00", price: 6000, available: true },
  { id: "evening", label: "Evening Session", start: "18:00", end: "22:00", price: 7500, available: true },
  { id: "night", label: "Night Session (Floodlights)", start: "22:00", end: "23:30", price: 9000, available: false },
];

export const mockBookings: Booking[] = [
  {
    id: "BK-2401",
    customerName: "Rahul Sharma",
    email: "rahul@email.com",
    phone: "+91 98765 11111",
    date: "2026-05-28",
    slotId: "evening",
    slotLabel: "Evening Session",
    totalAmount: 7500,
    advancePaid: 1875,
    status: "pending",
    createdAt: "2026-05-26T10:30:00",
  },
  {
    id: "BK-2400",
    customerName: "Priya Patel",
    email: "priya@email.com",
    phone: "+91 98765 22222",
    date: "2026-05-27",
    slotId: "morning",
    slotLabel: "Morning Session",
    totalAmount: 4500,
    advancePaid: 1125,
    status: "approved",
    createdAt: "2026-05-25T14:20:00",
  },
  {
    id: "BK-2399",
    customerName: "Amit Singh",
    email: "amit@email.com",
    phone: "+91 98765 33333",
    date: "2026-05-29",
    slotId: "day",
    slotLabel: "Day Session",
    totalAmount: 5500,
    advancePaid: 1375,
    status: "approved",
    createdAt: "2026-05-24T09:15:00",
  },
];

export const ballStock: BallStock[] = [
  { id: "1", type: "Kookaburra Red", purchased: 120, used: 78, current: 42, lastUpdated: "2026-05-25" },
  { id: "2", type: "SG White", purchased: 80, used: 45, current: 35, lastUpdated: "2026-05-24" },
  { id: "3", type: "Tennis Ball (Practice)", purchased: 200, used: 156, current: 44, lastUpdated: "2026-05-26" },
];

export const ballTransactions: BallTransaction[] = [
  { id: "T1", type: "purchase", ballType: "Kookaburra Red", quantity: 24, date: "2026-05-20", notes: "Season stock" },
  { id: "T2", type: "usage", ballType: "Kookaburra Red", quantity: 12, date: "2026-05-22", notes: "Weekend matches" },
  { id: "T3", type: "purchase", ballType: "SG White", quantity: 20, date: "2026-05-18" },
  { id: "T4", type: "usage", ballType: "Tennis Ball (Practice)", quantity: 30, date: "2026-05-25", notes: "Academy sessions" },
];

export const liveStream: LiveStream = {
  id: "1",
  title: "Crossline Premier League — Final",
  youtubeUrl: youtube.liveMain,
  isLive: true,
  scheduledAt: "2026-05-26T18:00:00",
};

export const galleryImages = galleryMedia;

export const customers: Customer[] = [
  { id: "C1", name: "Rahul Sharma", email: "rahul@email.com", phone: "+91 98765 11111", totalBookings: 8, joinedAt: "2025-06-12" },
  { id: "C2", name: "Priya Patel", email: "priya@email.com", phone: "+91 98765 22222", totalBookings: 5, joinedAt: "2025-09-03" },
  { id: "C3", name: "Amit Singh", email: "amit@email.com", phone: "+91 98765 33333", totalBookings: 12, joinedAt: "2024-11-20" },
];

export const blockedDates = ["2026-05-30", "2026-06-01"];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/booking", label: "Book Ground" },
  { href: "/live", label: "Live Match" },
  { href: "/gallery", label: "Gallery" },
  { href: "/rules", label: "Rules" },
  { href: "/contact", label: "Contact" },
];
