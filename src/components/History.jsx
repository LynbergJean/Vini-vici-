import "./History.css";

function History({ history }) {
  return (
    <aside className="history">
      <h2 className="history-title">History</h2>
      {history.length === 0 ? (
        <p className="history-empty">Your discoveries will appear here.</p>
      ) : (
        <ul className="history-list">
          {[...history].reverse().map((cat) => (
            <li key={cat.id} className="history-item">
              <img
                src={cat.url}
                alt={cat.name}
                className="history-thumb"
                loading="lazy"
              />
              <div className="history-meta">
                <span>{cat.name}</span>
                <span>{cat.origin}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default History;
