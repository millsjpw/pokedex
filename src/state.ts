import { createInterface, type Interface } from "readline";
import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { PokeAPI } from "./pokeapi.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { Pokemon } from "./pokemon.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    api: PokeAPI;
    nextLocationsURL?: string;
    prevLocationsURL?: string;
    pokedex: Record<string, Pokemon>;
}

export function initState(): State {
    const readline = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'Pokedex > '
    });
    return {
        readline,
        commands: getCommands(),
        api: new PokeAPI(),
        pokedex: {},
    };
}

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the Pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Lists all available commands",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Lists locations of Pokemon",
            callback: commandMapForward,
        },
        mapb: {
            name: "mapb",
            description: "Go back to the previous page of locations",
            callback: commandMapBack,
        },
        explore: {
            name: "explore",
            description: "Explore a specific location for Pokemon encounters (usage: explore <location-name>)",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Attempt to catch a Pokemon (usage: catch <pokemon-name>)",
            callback: commandCatch
        },
        inspect: {
            name: "inspect",
            description: "Inspect a caught Pokemon for details (usage: inspect <pokemon-name>)",
            callback: commandInspect
        },
        pokedex: {
            name: "pokedex",
            description: "View your current Pokedex with all caught Pokemon",
            callback: commandPokedex
        }
    };
}