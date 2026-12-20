import { useState } from "react";
const objects = [
  ["Chandelier", 10, "62,987"],
  ["Window", 3, "97,186"],
  ["Drawers", 16, "43,563"],
  ["Bedspread", 5, "86,069"],
  ["Cabinet", 12, "50,883"],
];
export default function Explorer() {
  const [index, select] = useState(0);
  const [view, change] = useState(0);
  const [marked, toggle] = useState(false);
  const [name, id, count] = objects[index];
  const base = "/assets/gaussian2asset/" + id + "-";
  return (
    <section className="explorer" aria-label="Explore five candidate instances">
      <div className="choices">
        {objects.map(([label], i) => (
          <button
            key={label}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="pair">
        <figure>
          <img
            id="room"
            src={base + (marked ? "ctx.jpg" : "room.png")}
            alt={name + (marked ? " highlighted" : "") + " in the room"}
          />
          <figcaption>
            Room view
            <button aria-pressed={marked} onClick={() => toggle(!marked)}>
              Highlight instance
            </button>
          </figcaption>
        </figure>
        <figure>
          <img
            id="object"
            src={base + view + ".jpg"}
            alt={"Isolated " + name}
          />
          <figcaption>
            <span aria-live="polite">
              #{String(id).padStart(4, "0")} · {count} Gaussians
            </span>
            <span className="angles">
              {["Main", "Side", "Top"].map((label, i) => {
                const angle = [0, 1, 3][i];
                return (
                  <button
                    key={angle}
                    aria-pressed={view === angle}
                    onClick={() => change(angle)}
                  >
                    {label}
                  </button>
                );
              })}
            </span>
          </figcaption>
        </figure>
      </div>
      <p className="note">
        Select an object to compare it with its surroundings. Each isolated
        rendering fits the frame independently.
      </p>
    </section>
  );
}
