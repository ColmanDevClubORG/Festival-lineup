import { useState } from "react";

export interface ShowCardProps {
  id: number;
  artist: string;
  stage: string;
  day: string;
  hour: string;
  ticketsLeft: number;
  image: string;
}

export default function ShowCard(Props: ShowCardProps) {

  const [isInterested, setIsInterested] = useState<boolean>(false);


  function handleToggleInterested() {
    setIsInterested((prev) => !prev);
  }


  let ticketsStatusText: string;

  if (Props.ticketsLeft === 0) {
    ticketsStatusText = "SOLD OUT";
  } else if (Props.ticketsLeft <= 30) {
    ticketsStatusText = "Last tickets – hurry up!";
  } else {
    ticketsStatusText = "Tickets available";
  }


  

  let interestedText: string;

  if (isInterested === true) {
    interestedText = "This show is in your interested list 🎟️";
  } else {
    interestedText = "You haven't added this show yet";
  }

  return (
    <article className="show-card">
      <div className="show-image-wrapper">
        <img
          src={Props.image}
          alt={Props.artist}
          className="show-image"
        />

        

      </div>


      <header className="show-header">
        <h2 className="show-artist">
          {isInterested ? "⭐ " : ""}
          {Props.artist}

        </h2>
        <p className="show-meta">
          {Props.stage}
          {Props.day}
          {Props.hour}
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
        {isInterested ? "Remove from my list" : "Mark as interested"}
      </button>
    </article>
  );
}
