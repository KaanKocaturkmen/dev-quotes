"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");

    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  function removeFavorite(id) {
    const updated = favorites.filter((item) => item.id !== id);

    setFavorites(updated);

    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Favorites</h1>
      <Link href="/" className="underline">
        ← Back to Quotes
      </Link>

      {favorites.length === 0 ? (
        <p>No favorite quotes yet.</p>
      ) : (
        <div className="space-y-4">
          {favorites.map((item) => (
            <div key={item.id} className="border rounded p-4 bg-gray-100 border-gray-300">
              <p className="italic">"{item.quote}"</p>

              <p className="mt-2">— {item.author}</p>

              <button
                onClick={() => removeFavorite(item.id)}
                className="mt-3 bg-red-500 text-white px-3 py-1 rounded cursor-pointer hover:bg-red-600 transition"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
