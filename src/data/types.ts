export type WishlistType = "destination" | "tour" | "hotel";
export type WishlistItem = { id: string; type: WishlistType };
export type PlanActivity = {
  id: string;
  name: string;
  time: string;
  notes: string;
};
export type PlanDay = {
  id: string;
  destination: string;
  notes: string;
  activities: PlanActivity[];
};
export type Trip = {
  id: string;
  name: string;
  destinations: string[];
  startDate: string;
  endDate: string;
  days: PlanDay[];
  updatedAt: string;
};
export type Preferences = {
  travelStyle: string;
  travelers: number;
  newsletter: boolean;
};
