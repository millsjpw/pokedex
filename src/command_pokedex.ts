import { State } from "./state.js";

export async function commandPokedex(state: State) {
    console.log("Your Pokedex:");
    if (Object.keys(state.pokedex).length === 0) {
        console.log("  No Pokemon caught yet! Explore locations to find some.");
        return;
    }
    for (const pokemonName in state.pokedex) {
        console.log(`  - ${pokemonName}`);
    }
}