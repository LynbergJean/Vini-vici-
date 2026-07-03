import "./CurrentCard.css";

function CurrentCard({ cat, onAttributeClick, banList }) {
  if (!cat) {
    return (
      <div className="current-card empty-card">
        <p className="empty-message">
          Hit <strong>Discover</strong> to meet a random cat breed.
        </p>
      </div>
    );
  }

  const { url, name, origin, life_span } = cat;

  const attributes = [
    { label: "Breed", value: name },
    { label: "Origin", value: origin },
    { label: "Life Span", value: life_span },
  ];

  return (
    <div className="current-card">
      <img
        className="cat-image"
        src={url}
        alt={`A ${name} cat`}
        loading="lazy"
      />
      <div className="attributes">
        {attributes.map(({ label, value }) => {
          const isBanned = banList.includes(value);
          return (
            <button
              key={label}
              className={`attribute-chip ${isBanned ? "banned" : ""}`}
              onClick={() => onAttributeClick(value)}
              title={isBanned ? "Click to unban" : "Click to ban"}
            >
              <span className="attr-label">{label}</span>
              <span className="attr-value">{value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default CurrentCard;
