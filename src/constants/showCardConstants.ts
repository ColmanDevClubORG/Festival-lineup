export const SHOW_CARD_CONSTANTS = {
  SOLD_OUT: "SOLD OUT",
  LAST_TICKETS: "Last tickets – hurry up!",
  TICKETS_AVAILABLE: "Tickets available",
  YOUR_INTERESTED_LIST: "This show is in your interested list 🎟️",
  NO_ADDED_SHOW: "You haven't added this show yet",
} as const;

export const SHOW_CARD_LIMITS = {
  SOLD_OUT: 0,
  LAST_TICKETS_THRESHOLD: 30,
} as const;

export const SHOW_CARD_BUTTON_TEXT = {
  REMOVE: "Remove from my list",
  ADD: "Mark as interested",
} as const;

export const SHOW_CARD_UI = {
  INTERESTED_ICON: "⭐ ",
} as const;
