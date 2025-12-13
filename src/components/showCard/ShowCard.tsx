import { useInterested } from "../../hooks/useInterested";
import {
  getInterestedStatusText,
  getTicketsStatusText,
} from "../../utils/showCardUtils";
import type { Show } from "../../interfaces/show";

export default function ShowCard({
  artist,
  stage,
  day,
  hour,
  ticketsLeft,
  image,
}: Show) {

  const { isInterested, toggleInterested } = useInterested();

  const ticketsStatusText = getTicketsStatusText(ticketsLeft);
  const interestedText = getInterestedStatusText(isInterested);

  return (
    <article className="show-card">
      <div className="show-image-wrapper">
        <img src={image} alt={artist} className="show-image" />
      </div>

      <header className="show-header">
        <h2 className="show-artist">
          {isInterested ? "⭐ " : ""}
          {artist}
        </h2>
        <p className="show-meta">
          {stage} · {day} · {hour}
        </p>
      </header>

      <section className="show-info">
        <p className="tickets-status">{ticketsStatusText}</p>

        <p className="interested-status">{interestedText}</p>
      </section>

      <button className="interested-button" onClick={toggleInterested}>
        {isInterested ? "Remove from my list" : "Mark as interested"}
      </button>
    </article>
  );
}
