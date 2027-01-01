export class PinterestError extends Error {
	constructor(message: string) {
		super(message);
		this.name = "PinterestError";
	}
}

export class PinterestRateLimited extends PinterestError {
	constructor(message: string) {
		super(message);
		this.name = "PinterestRateLimited";
	}
}

export interface PinterestPin {
	id: string | null;
	title: string;
	description: string;
	imageUrl: string;
	pinUrl: string | null;
}

export interface PinterestSearchSession {
	id: string;
	userId: string;
	query: string;
	pins: PinterestPin[];
	page: number;
	createdAt: number;
}
