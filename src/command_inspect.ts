import { State } from "./state.js";
import { Pokemon } from "./pokemon.js";

export async function commandInspect(state: State, pokemonName: string) {
    if (!state.pokedex[pokemonName]) {
        console.log(`${pokemonName} is not in your Pokedex. Try catching it first!`);
        return;
    }
    const pokemon: Pokemon = state.pokedex[pokemonName];
    console.log(`Name: ${pokemonName}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log(`Stats:`);
    for (const stat of pokemon.stats) {
        console.log(`  - ${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log(`Types:`);
    for (const type of pokemon.types) {
        console.log(`  - ${type.type.name}`);
    }
}