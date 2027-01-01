import { REQUEST_TIMEOUT_MS, USER_AGENTS } from "./constants";
import { PinterestError, type PinterestPin } from "./types";

export interface PinterestImage {
	buffer: Buffer;
	name: string;
}

export async function fetchPinterestImage(
	pin: PinterestPin,
): Promise<PinterestImage> {
	const res = await fetch(pin.imageUrl, {
		signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		headers: {
			Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
			"User-Agent": USER_AGENTS[0] as string,
		},
	});
	if (!res.ok) {
		throw new PinterestError(`Failed to download image (HTTP ${res.status})`);
	}
	const contentType = (res.headers.get("content-type") ?? "").split(";")[0];
	const extFromType: Record<string, string> = {
		"image/jpeg": "jpg",
		"image/png": "png",
		"image/webp": "webp",
		"image/gif": "gif",
	};
	const urlExt = pin.imageUrl.split("?")[0]?.match(/\.(jpe?g|png|webp|gif)$/i);
	const ext =
		(extFromType[contentType ?? ""] ??
			urlExt?.[1]?.toLowerCase().replace("jpeg", "jpg")) ||
		"jpg";
	const buffer = Buffer.from(await res.arrayBuffer());
	if (buffer.length === 0)
		throw new PinterestError("Pinterest image was empty.");
	return { buffer, name: `pinterest.${ext}` };
}
