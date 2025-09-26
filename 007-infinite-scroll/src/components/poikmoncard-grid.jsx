import React from 'react'
import PokemonCard from './PokemonCard'



export  function PokemonCardGrid({ items }) {
  return (
    <div className="grid" aria-live="polite">
      {items.map((p) => (

        <PokemonCard key={p.url} name={p.name} />
      ))}
    </div>
  );
}
export default PokemonCardGrid 
