import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client, Collection, Events, GatewayIntentBits } from "discord.js";
import { createHoshimi, type Hoshimi } from "hoshimi";
import mongoose from "mongoose";
import {
	lavalinkHost,
	lavalinkPassword,
	lavalinkPort,
	lavalinkSSL,
	mongoURL,
	token,
} from "@/config/env";
import loadCommands from "@/handlers/commands";
import loadEvents from "@/handlers/events";
import loadInteractions from "@/handlers/interactions";
import loadLavalinkEvents from "@/handlers/lavalinkEvents";
import { registerLifecycleHandlers } from "@/utils/core/lifecycle";
import logger, { logBanner } from "@/utils/core/logger";

declare module "discord.js" {
	interface Client {
		lavalink: Hoshimi;
	}
}

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const client = new Client({
	// Never ping users, roles, or @everyone by default. A command can still
	// allow pings by passing its own `allowedMentions` option.
	allowedMentions: { parse: [], repliedUser: false },
	intents: [
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent,
		GatewayIntentBits.GuildVoiceStates,
		// GatewayIntentBits.GuildMembers,
		// GatewayIntentBits.GuildPresences,
		// GatewayIntentBits.GuildMessageReactions,
		// GatewayIntentBits.GuildModeration,
		// GatewayIntentBits.GuildInvites,
		// GatewayIntentBits.GuildScheduledEvents,
		// GatewayIntentBits.DirectMessages,
		// GatewayIntentBits.DirectMessageReactions
	],
});

client.lavalink = createHoshimi({
	nodes: [
		{
			host: lavalinkHost,
			port: lavalinkPort,
			password: lavalinkPassword,
			secure: lavalinkSSL,
		},
	],
	sendPayload(guildId, payload) {
		client.guilds.cache.get(guildId)?.shard.send(payload);
	},
});

client.prefixCommands = new Collection();
client.slashCommands = new Collection();
client.contextMenuCommands = new Collection();
client.buttonHandlers = new Collection();
client.modalHandlers = new Collection();
client.selectMenuHandlers = new Collection();

client.on(Events.Raw, (packet) => client.lavalink.updateVoiceState(packet));

registerLifecycleHandlers(client);

logBanner("Ivy", "discord");
logger.info("Starting up...\n");

try {
	await mongoose.connect(mongoURL, { serverSelectionTimeoutMS: 5_000 });
	logger.success("Database connected\n");
} catch (error) {
	logger.fatal.bold("Database connection failed", {
		reason: error instanceof Error ? error.message : String(error),
	});
	process.exit(1);
}

await loadCommands(client, rootDir);
await loadEvents(client, rootDir);
await loadLavalinkEvents(client, rootDir);
await loadInteractions(client, rootDir);

console.log();
await client.login(token);
