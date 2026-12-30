import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client, Collection, GatewayIntentBits } from "discord.js";
import { token } from "@/config/env";
import loadCommands from "@/handlers/commands";
import loadEvents from "@/handlers/events";
import loadInteractions from "@/handlers/interactions";
import { registerLifecycleHandlers } from "@/utils/lifecycle";
import logger, { logBanner } from "@/utils/logger";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const client = new Client({
	// Never ping users, roles, or @everyone by default. A command can still
	// allow pings by passing its own `allowedMentions` option.
	allowedMentions: { parse: [], repliedUser: false },
	intents: [
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent,
		// GatewayIntentBits.GuildMembers,
		// GatewayIntentBits.GuildPresences,
		// GatewayIntentBits.GuildMessageReactions,
		// GatewayIntentBits.GuildVoiceStates,
		// GatewayIntentBits.GuildModeration,
		// GatewayIntentBits.GuildInvites,
		// GatewayIntentBits.GuildScheduledEvents,
		// GatewayIntentBits.DirectMessages,
		// GatewayIntentBits.DirectMessageReactions
	],
});

client.prefixCommands = new Collection();
client.slashCommands = new Collection();
client.contextMenuCommands = new Collection();
client.buttonHandlers = new Collection();
client.modalHandlers = new Collection();
client.selectMenuHandlers = new Collection();

registerLifecycleHandlers(client);

logBanner("Ivy", "discord");
logger.info("Starting up...\n");

await loadCommands(client, rootDir);
await loadEvents(client, rootDir);
await loadInteractions(client, rootDir);

console.log();
await client.login(token);
