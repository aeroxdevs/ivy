import type { Collection } from "discord.js";
import type { Hoshimi } from "hoshimi";
import type {
	ContextMenuCommandInstance,
	PrefixCommandInstance,
	SlashCommandInstance,
} from "@/types/commands";
import type {
	AnySelectMenuHandler,
	ButtonHandler,
	ModalHandler,
	OverflowMenuHandler,
} from "@/types/interactions";

declare module "discord.js" {
	interface Client {
		prefixCommands: Collection<string, PrefixCommandInstance>;
		slashCommands: Collection<string, SlashCommandInstance>;
		contextMenuCommands: Collection<string, ContextMenuCommandInstance>;
		buttonHandlers: Collection<string, ButtonHandler>;
		overflowMenuHandlers: Collection<string, OverflowMenuHandler>;
		modalHandlers: Collection<string, ModalHandler>;
		selectMenuHandlers: Collection<string, AnySelectMenuHandler>;
		activityInterval?: NodeJS.Timeout;
		lavalink: Hoshimi;
	}
}
