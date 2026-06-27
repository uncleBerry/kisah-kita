export interface TimelineEvent {
  id: number;
  date: string;
  title: string;
  content: string;
  iconName: "chat" | "mail" | "mic" | "heart" | "compass" | "anchor" | "clock" | "star";
  badgeText?: string;
  season?: string;
}

export interface PetalType {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
  rotation: string;
}
