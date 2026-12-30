import {
	ActionRowBuilder,
	type APIMessageComponentEmoji,
	ButtonBuilder,
	ButtonStyle,
	ChannelSelectMenuBuilder,
	type ChannelType,
	CollapsibleBuilder,
	CollapsibleItemBuilder,
	Colors,
	ContainerBuilder,
	FileBuilder,
	MediaGalleryBuilder,
	MediaGalleryItemBuilder,
	MentionableSelectMenuBuilder,
	MenuActionItemBuilder,
	MenuActionItemStyle,
	type MessageActionRowComponentBuilder,
	OverflowMenuBuilder,
	OverflowMenuGroupBuilder,
	RoleSelectMenuBuilder,
	SectionBuilder,
	type SelectMenuComponentOptionData,
	SeparatorBuilder,
	SeparatorSpacingSize,
	StringSelectMenuBuilder,
	TextDisplayBuilder,
	ThumbnailBuilder,
	ThumbnailSize,
	UserSelectMenuBuilder,
} from "discord.js";

export {
	ButtonStyle,
	MenuActionItemStyle,
	SeparatorSpacingSize,
	ThumbnailSize,
};

export type ContainerChild =
	| ActionRowBuilder<MessageActionRowComponentBuilder>
	| CollapsibleBuilder
	| FileBuilder
	| MediaGalleryBuilder
	| SectionBuilder
	| SeparatorBuilder
	| TextDisplayBuilder;

export type CollapsibleItemChild = Exclude<ContainerChild, CollapsibleBuilder>;

export type SectionAccessory =
	ButtonBuilder | ThumbnailBuilder | OverflowMenuBuilder;

export type SelectOption = SelectMenuComponentOptionData;

export interface MediaGalleryEntry {
	url: string;
	description?: string;
	spoiler?: boolean;
}

export interface CollapsibleItemInput {
	label: string;
	components: CollapsibleItemChild[];
	description?: string;
	expanded?: boolean;
}

export interface OverflowMenuGroupInput {
	components: MenuActionItemBuilder[];
	label?: string;
}

export interface MenuActionItemOptions {
	style?: MenuActionItemStyle;
	customId?: string;
	url?: string;
	description?: string;
	emoji?: APIMessageComponentEmoji;
	disabled?: boolean;
}

function addChild(
	target: ContainerBuilder | CollapsibleItemBuilder,
	child: ContainerChild,
): void {
	if (child instanceof ActionRowBuilder) {
		target.addActionRowComponents(child);
	} else if (child instanceof FileBuilder) {
		target.addFileComponents(child);
	} else if (child instanceof MediaGalleryBuilder) {
		target.addMediaGalleryComponents(child);
	} else if (child instanceof SectionBuilder) {
		target.addSectionComponents(child);
	} else if (child instanceof SeparatorBuilder) {
		target.addSeparatorComponents(child);
	} else if (child instanceof TextDisplayBuilder) {
		target.addTextDisplayComponents(child);
	} else if (
		child instanceof CollapsibleBuilder &&
		target instanceof ContainerBuilder
	) {
		target.addCollapsibleComponents(child);
	} else {
		throw new TypeError(
			`Unsupported child component: ${child?.constructor?.name ?? String(child)}`,
		);
	}
}

export function baseContainer(
	components: ContainerChild[] = [],
	accentColor: number = Colors.White,
	spoiler = false,
): ContainerBuilder {
	const container = new ContainerBuilder().setAccentColor(accentColor);
	if (spoiler) container.setSpoiler(true);
	for (const child of components) {
		addChild(container, child);
	}
	return container;
}

export function errorContainer(message: string): ContainerBuilder {
	return baseContainer(
		[
			TextDisplay("Something Went Wrong!"),
			Separator(),
			TextDisplay(`>>> ${message}`),
		],
		Colors.Red,
	);
}

export function baseSection(
	components: TextDisplayBuilder[],
	accessory: SectionAccessory,
): SectionBuilder {
	const section = new SectionBuilder().addTextDisplayComponents(...components);
	if (accessory instanceof ButtonBuilder) {
		return section.setButtonAccessory(accessory);
	}
	if (accessory instanceof ThumbnailBuilder) {
		return section.setThumbnailAccessory(accessory);
	}
	if (accessory instanceof OverflowMenuBuilder) {
		return section.setOverflowMenuAccessory(accessory);
	}
	throw new TypeError(
		"baseSection: accessory must be a Button, Thumbnail, or OverflowMenu.",
	);
}

export function TextDisplay(content: string): TextDisplayBuilder {
	return new TextDisplayBuilder().setContent(content);
}

export function Thumbnail(
	description: string,
	url: string,
	size?: ThumbnailSize,
	spoiler = false,
): ThumbnailBuilder {
	const thumb = new ThumbnailBuilder().setURL(url);
	if (description) thumb.setDescription(description);
	if (size !== undefined) thumb.setSize(size);
	if (spoiler) thumb.setSpoiler(true);
	return thumb;
}

export function MediaGallery(
	items: (string | MediaGalleryEntry)[],
): MediaGalleryBuilder {
	return new MediaGalleryBuilder().addItems(
		...items.map((entry) => {
			if (typeof entry === "string") {
				return new MediaGalleryItemBuilder().setURL(entry);
			}
			const item = new MediaGalleryItemBuilder().setURL(entry.url);
			if (entry.description) item.setDescription(entry.description);
			if (entry.spoiler) item.setSpoiler(true);
			return item;
		}),
	);
}

export function File(url: string, spoiler = false): FileBuilder {
	const file = new FileBuilder().setURL(url);
	if (spoiler) file.setSpoiler(true);
	return file;
}

export function Separator(
	divider = true,
	size: SeparatorSpacingSize = SeparatorSpacingSize.Small,
): SeparatorBuilder {
	return new SeparatorBuilder().setDivider(divider).setSpacing(size);
}

export function CollapsibleItem(
	label: string,
	components: CollapsibleItemChild[],
	options: { description?: string; expanded?: boolean } = {},
): CollapsibleItemBuilder {
	const item = new CollapsibleItemBuilder().setLabel(label);
	if (options.description !== undefined)
		item.setDescription(options.description);
	if (options.expanded !== undefined) item.setExpanded(options.expanded);
	for (const child of components) {
		addChild(item, child);
	}
	return item;
}

export function Collapsible(
	items: (CollapsibleItemBuilder | CollapsibleItemInput)[],
): CollapsibleBuilder {
	return new CollapsibleBuilder().addItems(
		...items.map((item) =>
			item instanceof CollapsibleItemBuilder
				? item
				: CollapsibleItem(item.label, item.components, {
						description: item.description,
						expanded: item.expanded,
					}),
		),
	);
}

export function MenuActionItem(
	label: string,
	options: MenuActionItemOptions,
): MenuActionItemBuilder {
	const style = options.style ?? MenuActionItemStyle.Default;
	const item = new MenuActionItemBuilder().setLabel(label).setStyle(style);
	if (style === MenuActionItemStyle.Link) {
		if (!options.url)
			throw new TypeError("MenuActionItem: url is required for Link style.");
		item.setURL(options.url);
	} else {
		if (!options.customId) {
			throw new TypeError(
				"MenuActionItem: customId is required for non-Link style.",
			);
		}
		item.setCustomId(options.customId);
	}
	if (options.description !== undefined)
		item.setDescription(options.description);
	if (options.emoji) item.setEmoji(options.emoji);
	if (options.disabled !== undefined) item.setDisabled(options.disabled);
	return item;
}

export function OverflowMenuGroup(
	components: MenuActionItemBuilder[],
	label?: string,
): OverflowMenuGroupBuilder {
	const group = new OverflowMenuGroupBuilder().addComponents(...components);
	if (label !== undefined) group.setLabel(label);
	return group;
}

export function OverflowMenu(
	groups: (OverflowMenuGroupBuilder | OverflowMenuGroupInput)[],
): OverflowMenuBuilder {
	return new OverflowMenuBuilder().addGroups(
		...groups.map((group) =>
			group instanceof OverflowMenuGroupBuilder
				? group
				: OverflowMenuGroup(group.components, group.label),
		),
	);
}

export function linkButton(
	label: string,
	url: string,
	disabled = false,
): ButtonBuilder {
	return new ButtonBuilder()
		.setStyle(ButtonStyle.Link)
		.setLabel(label)
		.setURL(url)
		.setDisabled(disabled);
}

export function primaryButton(
	label: string,
	customId: string,
	disabled = false,
): ButtonBuilder {
	return new ButtonBuilder()
		.setStyle(ButtonStyle.Primary)
		.setLabel(label)
		.setCustomId(customId)
		.setDisabled(disabled);
}

export function secondaryButton(
	label: string,
	customId: string,
	disabled = false,
): ButtonBuilder {
	return new ButtonBuilder()
		.setStyle(ButtonStyle.Secondary)
		.setLabel(label)
		.setCustomId(customId)
		.setDisabled(disabled);
}

export function successButton(
	label: string,
	customId: string,
	disabled = false,
): ButtonBuilder {
	return new ButtonBuilder()
		.setStyle(ButtonStyle.Success)
		.setLabel(label)
		.setCustomId(customId)
		.setDisabled(disabled);
}

export function dangerButton(
	label: string,
	customId: string,
	disabled = false,
): ButtonBuilder {
	return new ButtonBuilder()
		.setStyle(ButtonStyle.Danger)
		.setLabel(label)
		.setCustomId(customId)
		.setDisabled(disabled);
}

export function ActionRow<T extends MessageActionRowComponentBuilder>(
	components: (T | null | undefined | false)[] = [],
): ActionRowBuilder<T> {
	const valid = components.filter((component): component is T =>
		Boolean(component),
	);
	if (valid.length === 0) {
		throw new TypeError("ActionRow requires at least one component.");
	}
	return new ActionRowBuilder<T>().addComponents(...valid);
}

export function SelectMenu(
	placeholder: string,
	options: SelectOption[],
	customId: string,
	min = 1,
	max = 1,
	disabled = false,
): StringSelectMenuBuilder {
	return new StringSelectMenuBuilder()
		.setCustomId(customId)
		.setPlaceholder(placeholder)
		.addOptions(options)
		.setMinValues(min)
		.setMaxValues(max)
		.setDisabled(disabled);
}

export function UserSelectMenu(
	placeholder: string,
	customId: string,
	min = 1,
	max = 1,
	disabled = false,
): UserSelectMenuBuilder {
	return new UserSelectMenuBuilder()
		.setCustomId(customId)
		.setPlaceholder(placeholder)
		.setMinValues(min)
		.setMaxValues(max)
		.setDisabled(disabled);
}

export function RoleSelectMenu(
	placeholder: string,
	customId: string,
	min = 1,
	max = 1,
	disabled = false,
): RoleSelectMenuBuilder {
	return new RoleSelectMenuBuilder()
		.setCustomId(customId)
		.setPlaceholder(placeholder)
		.setMinValues(min)
		.setMaxValues(max)
		.setDisabled(disabled);
}

export function ChannelSelectMenu(
	placeholder: string,
	customId: string,
	channelTypes?: ChannelType[],
	min = 1,
	max = 1,
	disabled = false,
): ChannelSelectMenuBuilder {
	const menu = new ChannelSelectMenuBuilder()
		.setCustomId(customId)
		.setPlaceholder(placeholder)
		.setMinValues(min)
		.setMaxValues(max)
		.setDisabled(disabled);
	if (channelTypes?.length) menu.setChannelTypes(channelTypes);
	return menu;
}

export function MentionableSelectMenu(
	placeholder: string,
	customId: string,
	min = 1,
	max = 1,
	disabled = false,
): MentionableSelectMenuBuilder {
	return new MentionableSelectMenuBuilder()
		.setCustomId(customId)
		.setPlaceholder(placeholder)
		.setMinValues(min)
		.setMaxValues(max)
		.setDisabled(disabled);
}
