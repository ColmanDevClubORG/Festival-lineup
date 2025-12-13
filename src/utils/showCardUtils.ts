import {
  SHOW_CARD_BUTTON_TEXT,
  SHOW_CARD_CONSTANTS,
  SHOW_CARD_LIMITS,
  SHOW_CARD_UI,
} from "../constants/showCardConstants";

export function getTicketsStatusText(ticketsLeft: number): string {
  if (ticketsLeft === SHOW_CARD_LIMITS.SOLD_OUT) {
    return SHOW_CARD_CONSTANTS.SOLD_OUT;
  }
  if (ticketsLeft <= SHOW_CARD_LIMITS.LAST_TICKETS_THRESHOLD) {
    return SHOW_CARD_CONSTANTS.LAST_TICKETS;
  }
  return SHOW_CARD_CONSTANTS.TICKETS_AVAILABLE;
}

export function getInterestedStatusText(isInterested: boolean): string {
  if (isInterested) {
    return SHOW_CARD_CONSTANTS.YOUR_INTERESTED_LIST;
  }
  return SHOW_CARD_CONSTANTS.NO_ADDED_SHOW;
}

export function getArtistPrefix(isInterested: boolean): string {
  return isInterested ? SHOW_CARD_UI.INTERESTED_ICON : "";
}

export function getInterestedButtonText(isInterested: boolean): string {
  return isInterested
    ? SHOW_CARD_BUTTON_TEXT.REMOVE
    : SHOW_CARD_BUTTON_TEXT.ADD;
}
