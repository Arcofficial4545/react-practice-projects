import React from "react";
import { highartworkurl } from "../hooks/usepokemon";

export default function PokemonCard({ name }) {
  return (
    <div className="card">
      <img src={highartworkurl(name)} alt={name} loading="lazy" />
      <div className="name">{name}</div>
    </div>
  );
}
