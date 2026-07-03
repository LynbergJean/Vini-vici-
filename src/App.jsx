import { useState, useEffect } from "react";
import CurrentCard from "./components/CurrentCard";
import BanList from "./components/BanList";
import History from "./components/History";
import "./App.css";

// The Cat API - free, no key required for read-only requests.
// Docs: https://developers.thecatapi.com/
const BASE_URL = "https://api.thecatapi.com/v1";

const MAX_ATTEMPTS = 30; // safety cap when ban list filters most breeds out

async function fetchAllBreeds() {
  const res = await fetch(`${BASE_URL}/breeds`);
  if (!res.ok) throw new Error(`Cat API error: ${res.status}`);
  const breeds = await res.json();
  return breeds.filter((b) => b.reference_image_id);
}

async function fetchRandomCat(allBreeds, banList) {
  const available = allBreeds.filter(
    (b) =>
      !banList.includes(b.name) &&
      !banList.includes(b.origin) &&
      !banList.includes(b.life_span)
  );

  if (available.length === 0) {
    throw new Error(
      "All breeds are banned! Try removing some bans to keep discovering."
    );
  }

  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    const breed = available[Math.floor(Math.random() * available.length)];

    const res = await fetch(`${BASE_URL}/images/${breed.reference_image_id}`);
    if (!res.ok) continue;

    const img = await res.json();

    return {
      id: img.id,
      url: img.url,
      name: breed.name,
      origin: breed.origin,
      life_span: breed.life_span,
      temperament: breed.temperament,
    };
  }

  throw new Error("Could not load a cat photo. Please try again.");
}

function App() {
  const [allBreeds, setAllBreeds] = useState([]);
  const [breedsError, setBreedsError] = useState(null);
  const [current, setCurrent] = useState(null);
  const [banList, setBanList] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllBreeds()
      .then(setAllBreeds)
      .catch((err) => setBreedsError(err.message));
  }, []);

  const handleDiscover = async () => {
    if (allBreeds.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const cat = await fetchRandomCat(allBreeds, banList);
      if (current) {
        setHistory((prev) => [...prev, current]);
      }
      setCurrent(cat);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAttributeClick = (value) => {
    setBanList((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleRemoveBan = (value) => {
    setBanList((prev) => prev.filter((v) => v !== value));
  };

  return (
    <div className="app-layout">
      <BanList banList={banList} onRemove={handleRemoveBan} />

      <main className="main-content">
        <header className="app-header">
          <h1 className="app-title">Cat Explorer</h1>
          <p className="app-subtitle">
            Discover random cat breeds from around the world
          </p>
        </header>

        {breedsError && (
          <p className="error-message">Failed to load breeds: {breedsError}</p>
        )}

        <CurrentCard
          cat={current}
          onAttributeClick={handleAttributeClick}
          banList={banList}
        />

        {error && <p className="error-message">{error}</p>}

        <button
          className="discover-btn"
          onClick={handleDiscover}
          disabled={loading || allBreeds.length === 0}
        >
          {loading ? "Finding..." : "Discover"}
        </button>

        <p className="hint-text">
          Click any attribute to ban it from future discoveries.
        </p>
      </main>

      <History history={history} />
    </div>
  );
}

export default App;
