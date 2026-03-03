import { State } from "./state.js";

export async function commandMapForward(state: State) {
    const url = state.nextLocationsURL;
    const data = await state.api.fetchLocations(url);
    state.nextLocationsURL = data.next || undefined;
    state.prevLocationsURL = data.previous || undefined;

    data.results.forEach((loc) => {
        console.log(`${loc.name}`);
    });
}

export async function commandMapBack(state: State) {
    if (!state.prevLocationsURL) {
        console.log("You're on the first page.");
        return;
    }
    const data = await state.api.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = data.next || undefined;
    state.prevLocationsURL = data.previous || undefined;

    data.results.forEach((loc) => {
        console.log(`${loc.name}`);
    });
}