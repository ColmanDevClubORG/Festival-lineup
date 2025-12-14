import { useState } from "react";

export interface ShowCardProps {
  artist: string;
  stage: string;
  day: string;
  hour: string;
  ticketsLeft: number;
  image: string;
}

export default function ShowCard(props: ShowCardProps) {
  const [isInterested, setIsInterested] = useState(false);

  function handleToggleInstrested() {
    setIsInterested((isInterested) => !isInterested);
  }

  let ticketsStatusText = "";

  if (props.ticketsLeft === 0) {
    ticketsStatusText = "SOLD OUT";
  } else if (props.ticketsLeft <= 30) {
    ticketsStatusText = "Last tickets – hurry up!";
  } else {
    ticketsStatusText = "Tickets available";
  }

  let interestedText = "";

  if (isInterested) {
    interestedText = "This show is in your interested list 🎟️";
  } else {
    interestedText = "You haven't added this show yet";
  }

  return (
    <article className="show-card">
      <div className="show-image-wrapper">
        <img src={props.image} alt={props.artist} className="show-image" />
        <div className="show-image-placeholder">Image goes here</div>
      </div>

      <header className="show-header">
        <h2 className="show-artist">
          {isInterested ? "⭐ " : ""}
          {props.artist}
        </h2>
        <p className="show-meta">
          {props.stage} · {props.day} · {props.hour}
        </p>
      </header>

      <section className="show-info">
        <p className="tickets-status">{ticketsStatusText}</p>

        <p className="interested-status">{interestedText}</p>
      </section>

      <button className="interested-button" onClick={handleToggleInstrested}>
        {isInterested ? "Remove from my list" : "Mark as interested"}
      </button>
    </article>
  );
}
