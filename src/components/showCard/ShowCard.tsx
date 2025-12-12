import { useEffect, useState } from "react";

export interface ShowCardProps {
  artist: string;
  stage: string;
  day: string;
  hour: string;
  ticketsLeft: number;
  image: string;
}
const BUTTON_INTERESTED_STATUS = {
  ADDED: "Add to interested",
  REMOVE: "Remove from interested",
};

const INTERESTED_STATUS = {
  ADDED: "This show is in your interested list 🎟️",
  NOT_ADDED: "You haven't added this show yet",
};

const TICKETS_STATUS = {
  SOLD_OUT: "SOLD OUT",
  LAST_TICKETS: "Last tickets hurry up!",
  AVAILABLE: "Tickets available",
};

export default function ShowCard({
  artist,
  stage,
  day,
  hour,
  ticketsLeft,
  image,
}: ShowCardProps) {
  const [isInterested, setIsInterested] = useState(false);
  const [ticketsStatusText, setTicketsStatusText] = useState("");

  useEffect(() => {
    const handleTicketsStatusText = (ticketsLeft: number) => {
      if (ticketsLeft === 0) {
        setTicketsStatusText(TICKETS_STATUS.SOLD_OUT);
        return;
      }
      if (ticketsLeft > 0 && ticketsLeft <= 30) {
        setTicketsStatusText(TICKETS_STATUS.LAST_TICKETS);
        return;
      }

      setTicketsStatusText(TICKETS_STATUS.AVAILABLE);
    };
    handleTicketsStatusText(ticketsLeft);
  }, []);

  const handleToggleInterested = () => {
    setIsInterested(!isInterested);
  };

  return (
    <article className="show-card">
      <div className="show-image-wrapper">
        <img src={image} alt={artist} className="show-image" />

        <div className="show-image-placeholder">Image goes here</div>
      </div>

      <header className="show-header">
        <h2 className="show-artist">
          {isInterested ? "⭐ " : ""} {artist}
        </h2>
        <p className="show-meta">
          {stage}· {day} ·{hour}
        </p>
      </header>

      <section className="show-info">
        <p className="tickets-status">{ticketsStatusText}</p>

        <p className="interested-status">
          {isInterested ? INTERESTED_STATUS.ADDED : INTERESTED_STATUS.NOT_ADDED}
        </p>
      </section>

      <button className="interested-button" onClick={handleToggleInterested}>
        {isInterested
          ? BUTTON_INTERESTED_STATUS.REMOVE
          : BUTTON_INTERESTED_STATUS.ADDED}
      </button>
    </article>
  );
}
