/* eslint-disable @typescript-eslint/no-unused-vars */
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
  card : ShowCardProps
) {
  const [isInterested, setIsInterested] = useState<boolean>(false);

  function handleToggleInterested() {
    // "flip" the boolean
    setIsInterested(!isInterested);
  }

  let ticketsStatusText: string;
  if (card.ticketsLeft === 0) {
    ticketsStatusText = "SOLD OUT";
  } else if (card.ticketsLeft <= 30) {
    ticketsStatusText = "Last tickets - hurry up!";
  } else if (card.ticketsLeft > 30) {
    ticketsStatusText = "Tickets available";
  } // if we suspect a negative value to be inserted
  else {
    ticketsStatusText = "Error! Negative number 💀";
  }

  const isInterestedText : string = isInterested ? "You haven't added this show yet" : "This show is in your interested list 🎟️"

  return (
    <article className="show-card">
      <div className="show-image-wrapper">
        <img src={card.image} alt={card.artist} className="show-image" />
        <div className="show-image-placeholder">Image goes here</div>
      </div>

      <header className="show-header">
        <h2 className="show-artist">
          {/* if the left is true then render the right */}
          {isInterested && "⭐"} {card.artist}
        </h2>
        <p className="show-meta">
          {card.stage} · {card.day} · {card.hour}
        </p>
      </header>

      <section className="show-info">
        <p className="tickets-status">
          <p className="tickets-status">{ticketsStatusText}</p>
        </p>

        <p className="interested-status">
          <p className="interested-status">{isInterestedText}</p>
        </p>
      </section>

      <button
        className="interested-button"
        onClick={handleToggleInterested}
      >
        {isInterested ? "Remove from my list" : "Mark as interested"}
      </button>
    </article>
  );
}
