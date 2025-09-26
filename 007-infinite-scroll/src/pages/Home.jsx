import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { usePokemons, flattenPokemons } from "../hooks/usepokemon";
import {PokemonCardGrid } from "../components/poikmoncard-grid";

export default function Home() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    error,
  } = usePokemons();

  // trigger a little before the sentinel fully appears
  const { ref, inView } = useInView({  threshold: 0 });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (status === "pending") return <div className="center">Loading…</div>;
  if (status === "error") return <div className="center">Error: {error.message}</div>;

  const pokemons = flattenPokemons(data);

  return (
    <div className="wrap">
      <h1>Pokédex (Infinite Scroll)</h1>

      <PokemonCardGrid  items={pokemons} />


      {/* Sentinel */}
      <div ref={ref} className="loading" role="status" aria-live="polite">
        {isFetchingNextPage
          ? "Loading more…"
          : hasNextPage
          ? "Scroll to load more"
          : "All caught up!"}
      </div>
    </div>
  );
}

















































// useInView ek React hook hai jo tumhe batata hai ki ek DOM element screen par visible hai ya nahi.
// Infinite scroll, lazy image loading, animations on scroll
// THRESHHOLD MEAN  kitna visible hona chahiye (0 = 1px bhi chalega)  triggerOnce: false   
// agar true, toh sirf pehli baar fire hoga