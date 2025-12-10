import { useEffect, useState } from "react";

export interface ShowCardProps {
  artist: string;
  stage: string;
  day: string;
  hour: string;
  ticketsLeft: number;
  image: string;
}

export default function ShowCard(ShowProps: ShowCardProps) {
  const [isInterested, setisInterested] = useState(false);
  const [ticketsStatusText, setTicketsStatusText] = useState("");

  useEffect(() => {
    handleTicketsStatusText(ShowProps.ticketsLeft);
  }, []);

  const handleTicketsStatusText = (ticketsLeft: number) => {
    if (ticketsLeft === 0) {
      setTicketsStatusText("SOLD OUT");
    }

    if (ticketsLeft > 0 && ticketsLeft <= 30) {
      setTicketsStatusText("Last tickets hurry up!");
    }

    if (ticketsLeft > 30) {
      setTicketsStatusText("Tickets available");
    }
  };

  //  Function that toggles true/false in isInterested

  const handleToggleInterested = () => {
    setisInterested(!isInterested);
  };

  return (
    <article className="show-card">
      <div className="show-image-wrapper">
        <img
          src={ShowProps.image}
          alt={ShowProps.artist}
          className="show-image"
        />

        <div className="show-image-placeholder">Image goes here</div>
      </div>

      <header className="show-header">
        <h2 className="show-artist">
          {isInterested ? "⭐ " : ""} {ShowProps.artist}
        </h2>
        <p className="show-meta">
          {ShowProps.stage}· {ShowProps.day} ·{ShowProps.hour}
        </p>
      </header>

      <section className="show-info">
        <p className="tickets-status">{ticketsStatusText}</p>

        <p className="interested-status">
          {isInterested
            ? "This show is in your interested list 🎟️"
            : "You haven't added this show yet"}
        </p>
      </section>

      <button className="interested-button" onClick={handleToggleInterested}>
        {isInterested ? "Remove from interested" : "Add to interested"}
      </button>
    </article>
  );
}
