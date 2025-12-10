

import { useState } from "react";

export interface ShowCardProps {
  artist: string;
  stage: string;
  day: string;
  hour: string;
  ticketsLeft: number;
  image: string;
}

export default function ShowCard({
  artist,
  stage,
  day,
  hour,
  ticketsLeft,
  image,
}: ShowCardProps) {
  // state לעניין במופע
  const [isInterested, setIsInterested] = useState<boolean>(false);

  // טוגל לעניין
  function handleToggleInterested() {
    setIsInterested((prev) => !prev);
  }

  // סטטוס כרטיסים
  let ticketsStatusText: string;
  if (ticketsLeft === 0) {
    ticketsStatusText = "SOLD OUT";
  } else if (ticketsLeft > 0 && ticketsLeft <= 30) {
    ticketsStatusText = "Last tickets – hurry up!";
  } else {
    ticketsStatusText = "Tickets available";
  }

  // סטטוס עניין
  const interestedText = isInterested
    ? "This show is in your interested list 🎟️"
    : "You haven't added this show yet";

  const buttonText = isInterested
    ? "Remove from my list"
    : "Mark as interested";

  return (
    <article className="show-card">
      <div className="show-image-wrapper">
        <img src={image} alt={artist} className="show-image" />
      </div>

      <header className="show-header">
        <h2 className="show-artist">
          {isInterested && "⭐ "}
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

      <button
        className="interested-button"
        onClick={handleToggleInterested}
      >
        {buttonText}
      </button>
    </article>
  );
}

