export type BookingStatus = "pending" | "approved" | "rejected" | "cancelled";

export interface TimeSlot {
  id: string;
  label: string;
  start: string;
  end: string;
  price: number;
  available: boolean;
}

export interface Booking {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  date: string;
  slotId: string;
  slotLabel: string;
  totalAmount: number;
  advancePaid: number;
  status: BookingStatus;
  createdAt: string;
}

export interface BallStock {
  id: string;
  type: string;
  purchased: number;
  used: number;
  current: number;
  lastUpdated: string;
}

export interface BallTransaction {
  id: string;
  type: "purchase" | "usage";
  ballType: string;
  quantity: number;
  date: string;
  notes?: string;
}

export interface LiveStream {
  id: string;
  title: string;
  youtubeUrl: string;
  isLive: boolean;
  scheduledAt?: string;
}

export interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  alt: string;
  category: string;
  poster?: string;
}

/** @deprecated Use GalleryItem */
export type GalleryImage = GalleryItem;

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalBookings: number;
  joinedAt: string;
}
