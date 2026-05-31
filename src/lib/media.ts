/** Shared media types and path helpers */

export type MediaHost = 'github' | 'external';

export interface MediaItem {
  type?: 'image' | 'youtube';
  src: string;
  alt: string;
  caption?: string;
  /** @deprecated YouTube provides its own thumbnail; only used for local image posters */
  poster?: string;
  /** Where the image is hosted — inferred from src if omitted */
  host?: MediaHost;
}

/** Prefix local paths with the GitHub Pages base URL; pass through http(s) URLs unchanged */
export function mediaUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const base = import.meta.env.BASE_URL;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${clean}`;
}

export function isExternalUrl(src: string): boolean {
  return src.startsWith('http://') || src.startsWith('https://');
}

export function inferImageHost(src: string, host?: MediaHost): MediaHost {
  if (host) return host;
  return isExternalUrl(src) ? 'external' : 'github';
}

/** Extract 11-char YouTube video ID from URL or bare ID */
export function youtubeId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /(?:youtube\.com\/watch\?.*v=|youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/live\/([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

export function isYouTube(item: MediaItem): boolean {
  if (item.type === 'youtube') return true;
  return youtubeId(item.src) !== null;
}

export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

export function youtubeThumbnailUrl(id: string): string {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}
