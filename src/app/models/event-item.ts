// Named EventItem (not Event) to avoid a clash with the browser's built-in Event type.
export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string; // ISO format: YYYY-MM-DD
  place: string;
  price: number; // 0 means free
  imageUrl: string;
  description: string;
}
