import "./BanList.css";

function BanList({ banList, onRemove }) {
  return (
    <aside className="ban-list">
      <h2 className="ban-list-title">Ban List</h2>
      {banList.length === 0 ? (
        <p className="ban-empty">No bans yet. Click an attribute to ban it.</p>
      ) : (
        <ul className="ban-items">
          {banList.map((item) => (
            <li key={item}>
              <button
                className="ban-chip"
                onClick={() => onRemove(item)}
                title="Click to remove ban"
              >
                {item} x
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default BanList;
