import { useState, useEffect } from "react";
import Jokes from "./Jokes";

const Joke = () => {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJoke = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/randomjokes/joke/random"
      );
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setJoke(data.data.content);
    } catch (err) {
      setError(err.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  if (loading)
    return (
      <div className="grid place-content-center h-screen bg-black text-red-500">
        <div className="w-24 h-24 border-4 border-dashed rounded-full animate-spin border-red-600 mx-auto" />
        <h2 className="mt-4 text-xl font-bold">Loading...</h2>
        <p className="text-neutral-400">Keep on laughing while I get a joke</p>
      </div>
    );

  if (error)
    return (
      <div className="grid place-content-center h-screen bg-black text-red-500">
        <h2 className="text-xl font-bold mb-2">Error</h2>
        <p className="text-neutral-400">{error}</p>
        <button
          onClick={fetchJoke}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Try again
        </button>
      </div>
    );

  return (
    <div className="grid place-content-center h-screen bg-black text-neutral-100">
      <Jokes joke={joke} />
      <div className="relative inline-flex mt-6 group place-self-center">
        {/* glowing red ring */}
        <span className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-800 rounded-xl blur-md group-hover:blur-lg transition duration-300" />
        <button
          onClick={fetchJoke}
          className="relative px-6 py-3 text-lg font-bold bg-black border border-red-600 text-red-500 rounded-xl hover:bg-red-600 hover:text-black transition"
        >
          Generate a new Joke
        </button>
      </div>
    </div>
  );
};

export default Joke;
