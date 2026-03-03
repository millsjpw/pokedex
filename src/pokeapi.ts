import { Cache } from "./pokecache.js";
import { Pokemon } from "./pokemon.js";

export class PokeAPI {
    private static readonly BASE_URL = "https://pokeapi.co/api/v2";
    private cache: Cache;

    constructor() {
        this.cache = new Cache(5 * 60 * 1000); // Cache entries expire after 5 minutes
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL || `${PokeAPI.BASE_URL}/location-area/`;
        if (this.cache.has(url)) {
            return this.cache.get(url) as ShallowLocations;
        }
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`${response.statusText}`);
            }
            const data = await response.json();
            this.cache.add(url, data);
            return data as ShallowLocations;
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : String(error));
        }
        
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.BASE_URL}/location-area/${locationName}`;
        if (this.cache.has(url)) {
            return this.cache.get(url) as Location;
        }
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`${response.statusText}`);
            }
            const data = await response.json();
            this.cache.add(url, data);
            return data as Location;
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : String(error));
        }
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        const url = `${PokeAPI.BASE_URL}/pokemon/${pokemonName}`;
        if (this.cache.has(url)) {
            return this.cache.get(url) as Pokemon;
        }
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`${response.statusText}`);
            }
            const data = await response.json();
            this.cache.add(url, data);
            return data as Pokemon;
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : String(error));
        }
    }
}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  game_index: number;
  id: number;
  location: {
    name: string;
    url: string;
  };
  name: string;
  names: {
    language: {
      name: string;
      url: string;
    };
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: any[];
        max_level: number;
        method: {
          name: string;
          url: string;
        };
        min_level: number;
      }[];
      max_chance: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
};