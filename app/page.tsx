"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [quote, setQuote] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<any[]>([]);

  async function getQuote() {
    setLoading(true);

    const res = await fetch(
      "https://dummyjson.com/quotes/random"
    );

    const data = await res.json();

    setQuote(data);
    setLoading(false);
  }

  function addToFavorites() {
    if (!quote) return;

    const alreadyExists = favorites.some(
      (item) => item.id === quote.id
    );

    if (alreadyExists) {
      alert("This quote is already in your favorites.");
      return;
    }

    const updatedFavorites = [...favorites, quote];

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );
  }

  function toggleTheme() {
    const newTheme = !darkMode;

    setDarkMode(newTheme);

    localStorage.setItem("darkMode", JSON.stringify(newTheme));
  }

  useEffect(() => {
    getQuote();

    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    const savedTheme = localStorage.getItem("darkMode");
    if (savedTheme) {
      setDarkMode(JSON.parse(savedTheme));
    }
  }, []);

  return (
    <main
      className={`min-h-screen flex items-center justify-center p-4 transition-colors ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
        }`}
    >
      <div
        className={`max-w-xl text-center space-y-6 p-8 rounded-xl shadow-lg transition-colors ${darkMode ? "bg-gray-800" : "bg-gray-100"
          }`}
      >
        <h1 className="text-3xl font-bold">
          Dev Quotes
        </h1>
        <Link
          href="/favorites"
          className="underline"
        >
          View Favorites
        </Link>
        {
          favorites.length > 0 && (
            <p>
              You have {favorites.length} quotes in your favorites.
            </p>
          )
        }
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <p className={`text-xl italic text-gray-700 font-serif font-weight-bold ${darkMode ? "text-white" : "text-gray-700"}`}>
              "{quote?.quote}"
            </p>

            <p>
              - {quote?.author}
            </p>
          </>
        )}

        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded border cursor-pointer hover:bg-gray-300 transition"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <div className="flex justify-center gap-3">
          <button
            onClick={getQuote}
            className="bg-black text-white px-4 py-2 rounded cursor-pointer hover:bg-gray-800 transition"
          >
            New Quote
          </button>

          <button
            onClick={addToFavorites}
            className="bg-yellow-500 text-white px-4 py-2 cursor-pointer rounded hover:bg-yellow-600 transition"
          >
            ⭐ Add to Favorites
          </button>
        </div>
      </div>
    </main>
  );
}