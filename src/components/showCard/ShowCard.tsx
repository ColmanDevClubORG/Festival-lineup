import { useState } from "react";

export interface ShowCardProps {
  artist: string;
  stage: string;
  day: string;
  hour: string;
  ticketsLeft: number;
  image: string;
}

export default function ShowCard(
  {
    artist,
    stage,
    day,
    hour,
    ticketsLeft,
    image,
  }: ShowCardProps
) {

  const [isInterested, setIsInterested] = useState(false);

  const handleToggleInterested = (): void => {
    setIsInterested(!isInterested)
  }

  const ticketsStatusText = (): string => {
    if (ticketsLeft == 0) {
      return "SOLD OUT"
    }
    else if (ticketsLeft > 1 && ticketsLeft < 30) {
      return "Last tickets – hurry up!"
    }
    else {
      return "Tickets available"
    }
  }

  const interestText=isInterested ? "This show is in your interested list 🎟️":"You haven't added this show yet"

  return (
    <article className="show-card">
      <div className="show-image-wrapper">
        <div className="show-image-placeholder">
          <img src={image} alt={artist} className="show-image" />
        </div>
      </div>

      <header className="show-header">
        <h2 className="show-artist">
          {isInterested ? "⭐" : ""}
          {artist}
        </h2>
        <p className="show-meta">
          {stage} · {day} · {hour}
        </p>
      </header>

      <section className="show-info">
        <p className="tickets-status">
          {ticketsStatusText()}

        </p>

        <p className="interested-status">
          {interestText}
        </p>
      </section>

      <button
        className="interested-button"
        onClick={handleToggleInterested}
      >
        {isInterested ?  "Remove from my list": "Mark as interested"}
      </button>
    </article>
  );
}
