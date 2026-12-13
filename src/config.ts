const bool = (value: string | undefined, fallback: boolean): boolean =>
  value === undefined ? fallback : value.toLowerCase() === "true";

export const config = {
  channelName: process.env.CHANNEL_NAME ?? "Senhor Curioso",
  targetSeconds: Number(process.env.VIDEO_TARGET_SECONDS ?? 35),
  publishMode: process.env.PUBLISH_MODE ?? "auto",
  dryRun: bool(process.env.DRY_RUN, true),
  maxDailyVideos: Number(process.env.MAX_DAILY_VIDEOS ?? 1),
  platforms: {
    youtube: bool(process.env.YOUTUBE_UPLOAD_ENABLED, false),
    tiktok: bool(process.env.TIKTOK_PUBLISH_ENABLED, false),
    instagram: bool(process.env.INSTAGRAM_PUBLISH_ENABLED, false)
  }
};

if (!Number.isFinite(config.targetSeconds) || config.targetSeconds < 10 || config.targetSeconds > 180) {
  throw new Error("VIDEO_TARGET_SECONDS must be between 10 and 180.");
}
if (!["auto", "approval"].includes(config.publishMode)) {
  throw new Error("PUBLISH_MODE must be 'auto' or 'approval'.");
}
