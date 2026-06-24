const YOUTUBE_ID_PATTERN =
  /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|shorts\/|watch\?v=|watch\?.+&v=))([^&?/]+)/;

export function extractYouTubeId(url) {
  if (!url || typeof url !== "string") return null;
  return url.match(YOUTUBE_ID_PATTERN)?.[1] ?? null;
}

export function isYouTubeUrl(url) {
  if (!url || typeof url !== "string") return false;
  return /youtube\.com|youtu\.be/.test(url);
}

function appendQueryParam(url, key, value) {
  if (!url || new RegExp(`[?&]${key}=`).test(url)) return url;
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}${key}=${value}`;
}

function appendAutoplay(embedUrl) {
  return appendQueryParam(embedUrl, "autoplay", "1");
}

function appendMuted(embedUrl) {
  let url = appendQueryParam(embedUrl, "mute", "1");
  if (/vimeo\.com/i.test(embedUrl)) {
    url = appendQueryParam(url, "muted", "1");
  }
  return url;
}

/** Minimal YouTube embed — no native controls, no end-screen suggestions. */
function enhanceYouTubeEmbedUrl(
  embedUrl,
  videoId = null,
  { autoplay = false, muted = true } = {}
) {
  let url = appendQueryParam(embedUrl, "enablejsapi", "1");
  url = appendQueryParam(url, "controls", "0");
  url = appendQueryParam(url, "fs", "0");
  url = appendQueryParam(url, "rel", "0");
  url = appendQueryParam(url, "playsinline", "1");
  url = appendQueryParam(url, "modestbranding", "1");
  url = appendQueryParam(url, "iv_load_policy", "3");
  url = appendQueryParam(url, "disablekb", "1");

  if (videoId) {
    url = appendQueryParam(url, "loop", "1");
    url = appendQueryParam(url, "playlist", videoId);
  }

  if (autoplay) {
    url = appendAutoplay(url);
    if (muted) {
      url = appendMuted(url);
    }
  }

  return url;
}

export function getYouTubeEmbedUrl(videoId, options = {}) {
  if (!videoId) return "";
  return enhanceYouTubeEmbedUrl(
    `https://www.youtube.com/embed/${videoId}`,
    videoId,
    options
  );
}

/** Default poster for YouTube when no thumbnail is provided. */
export function getYouTubeThumbnail(videoId) {
  if (!videoId) return "";
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

export function isYouTubePlayer(player) {
  if (!player) return false;
  if (player.kind === "youtube") return true;
  return player.kind === "embed" && isYouTubeUrl(player.embedUrl);
}

/**
 * Normalizes post.video / post.contentVideo into a player config.
 * @returns {{ kind: 'youtube' | 'embed' | 'video', embedUrl?: string, src?: string, videoId?: string } | null}
 */
export function resolveVideoPlayer(data) {
  if (!data || typeof data !== "object") return null;

  const url = data.url ?? data.videoUrl ?? "";
  const type = (data.type ?? data.provider ?? "").toLowerCase();

  if (type === "youtube" || data.youtubeId || isYouTubeUrl(url)) {
    const id = data.youtubeId ?? extractYouTubeId(url);
    if (!id) return null;
    return {
      kind: "youtube",
      videoId: id,
      embedUrl: getYouTubeEmbedUrl(id),
    };
  }

  if (type === "embed" || data.embedUrl) {
    const embedUrl = data.embedUrl ?? url;
    if (!embedUrl) return null;
    const id = extractYouTubeId(embedUrl);
    const resolved = isYouTubeUrl(embedUrl)
      ? getYouTubeEmbedUrl(id, {})
      : appendMuted(appendAutoplay(embedUrl));
    return {
      kind: "embed",
      embedUrl: resolved,
      ...(id ? { videoId: id } : {}),
    };
  }

  const src = data.src ?? data.videoSrc ?? url;
  if (src && !isYouTubeUrl(src)) {
    return { kind: "video", src };
  }

  return null;
}

export function normalizeVideoData(post) {
  const raw = post?.video ?? post?.contentVideo ?? null;
  if (!raw) return null;

  const player = resolveVideoPlayer(raw);
  if (!player) return null;

  const youtubeId =
    player.videoId ??
    raw.youtubeId ??
    extractYouTubeId(raw.url ?? raw.videoUrl ?? raw.embedUrl ?? "");

  let thumbnail = raw.thumbnail ?? raw.poster ?? raw.thumb ?? "";
  if (!thumbnail && youtubeId) {
    thumbnail = getYouTubeThumbnail(youtubeId);
  }
  if (!thumbnail) {
    thumbnail = post?.image ?? "";
  }

  const heightPx = Number(raw.height ?? raw.heightPx);
  const height =
    Number.isFinite(heightPx) && heightPx > 0 ? heightPx : 800;

  /** No sound by default; set `muted: false` in content only if sound should start on. */
  const startMuted = raw.muted === false ? false : true;
  /** Set `soundControls: true` to show an enable-sound button while muted. */
  const soundControls = raw.soundControls === true;

  return {
    sectionTitle: raw.sectionTitle ?? raw.title ?? "",
    sectionDesc: raw.sectionDesc ?? raw.sectionLead ?? raw.lead ?? "",
    headingTag: raw.headingTag,
    actions: raw.actions ?? [],
    thumbnail,
    height,
    startMuted,
    soundControls,
    youtubeId,
    player,
  };
}
