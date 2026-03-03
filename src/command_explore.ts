import { State } from "./state.js";

export async function commandExplore(state: State, locationName: string) {
    try {
        const location = await state.api.fetchLocation(locationName);
        console.log(`Exploring ${location.name}...`);
        console.log("Found Pokemon:");
        for (const pokemon of location.pokemon_encounters) {
            console.log(`  - ${pokemon.pokemon.name}`);
        }
    } catch (error) {
        throw new Error(error instanceof Error ? error.message : String(error));
    }
}