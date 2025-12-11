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
  // TODO 2: Create state called isInterested of type boolean (default false)
  const [isInterested, setISInterested] = useState<boolean>(false);
  // TODO 3: Function that toggles true/false in isInterested
  function handleToggleInterested() {
  setISInterested(prev => !prev);
  }

  // TODO 4: Create ticketsStatusText (string):
  const ticketsStatusText =
    ticketsLeft === 0
      ? "SOLD OUT"
      : ticketsLeft <= 30
      ? "Last tickets – hurry up!"
      : "Tickets available";

  const interestedText = isInterested
    ? "This show is in your interested list 🎟️"
    : "You haven't added this show yet";

  // 0 → "SOLD OUT"
  // 1–30 → "Last tickets – hurry up!"
  // >30 → "Tickets available"

  // TODO 5: Create text for interest status based on isInterested:
  // false → "You haven't added this show yet"
  // true → "This show is in your interested list 🎟️"

  return (
    <article className="show-card">
      <div className="show-image-wrapper">
        {/* TODO 6: Replace placeholder with real <img> from props */}
        <img src={image} alt={artist} className="show-image" />
      </div>

      <header className="show-header">
        <h2 className="show-artist">
          {/* TODO 7: If isInterested → show ⭐ before artist name */}
          {isInterested ? "⭐ " : ""}
          {artist}
        </h2>
        <p className="show-meta">
          {stage} · {day} · {hour}
        </p>
      </header>

      <section className="show-info">
        <p className="tickets-status">
          {/* TODO 9: Display the ticketsStatusText */}
          {ticketsStatusText}
        </p>

        <p className="interested-status">
          {/* TODO 10: Display the interestedText */}
          {interestedText}
        </p>
      </section>

      <button
        className="interested-button"
        onClick={handleToggleInterested}
        // TODO 11: Connect onClick to handleToggleInterested function
      >
        {isInterested ? "Remove from my list" : "Mark as interested"}
      </button>
    </article>
  );
}
