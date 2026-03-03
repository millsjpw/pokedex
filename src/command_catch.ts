import { State } from "./state.js";
import { Pokemon } from "./pokemon.js";

export async function commandCatch(state: State, pokemonName: string) {
    try {
        const pokemon: Pokemon = await state.api.fetchPokemon(pokemonName);
        // simulate catch success based on the base experience of the Pokemon. The higher the base experience, the harder it is to catch.
        console.log("Throwing a Pokeball at " + pokemonName + "...");
        const catchChance = Math.max(0.1, 1 - pokemon.base_experience / 1000);
        if (Math.random() < catchChance) {
            console.log(`${pokemonName} was caught!`);
            state.pokedex[pokemonName] = pokemon;
        } else {
            console.log(`${pokemonName} escaped!`);
        }
    } catch (error) {
        throw new Error(`Failed to catch ${pokemonName}: ${error instanceof Error ? error.message : String(error)}`);
    }
}