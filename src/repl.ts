import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.toLowerCase().trim().split(" ").filter(word => word.length > 0);    
}

export async function startREPL(state: State) {
    const rl = state.readline;
    rl.prompt();
    rl.on('line', async (line: string) => {
        const input = cleanInput(line);
        if (input.length === 0) {
            rl.prompt();
            return;
        }
        const command = input[0];
        const commands = state.commands;
        if (command in commands) {
            try {
                await commands[command].callback(state, ...input.slice(1));
            } catch (error) {
                console.error(`Error executing command: ${(error as Error).message}`);
            }
        } else {
            console.log(`Unknown command: ${command}. Type "help" for a list of commands.`);
        }
        rl.prompt();
    });
}

