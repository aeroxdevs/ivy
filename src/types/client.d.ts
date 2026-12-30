import type { Collection } from "discord.js";
import type {
	ContextMenuCommandInstance,
	PrefixCommandInstance,
	SlashCommandInstance,
} from "@/types/commands";
import type {
	AnySelectMenuHandler,
	ButtonHandler,
	ModalHandler,
} from "@/types/interactions";

declare module "discord.js" {
	interface Client {
		prefixCommands: Collection<string, PrefixCommandInstance>;
		slashCommands: Collection<string, SlashCommandInstance>;
		contextMenuCommands: Collection<string, ContextMenuCommandInstance>;
		buttonHandlers: Collection<string, ButtonHandler>;
		modalHandlers: Collection<string, ModalHandler>;
		selectMenuHandlers: Collection<string, AnySelectMenuHandler>;
		activityInterval?: NodeJS.Timeout;
	}
}
