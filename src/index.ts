import { config } from "./config.js";

type Stage = "trend-research" | "topic-selection" | "fact-check" | "script" | "video-production" | "quality-gate" | "publishing" | "metrics";

const stages: Stage[] = [
  "trend-research", "topic-selection", "fact-check", "script",
  "video-production", "quality-gate", "publishing", "metrics"
];

async function main(): Promise<void> {
  console.log("Senhor Curioso AI Studio — cloud job starting");
  console.log(JSON.stringify({
    channel: config.channelName,
    targetSeconds: config.targetSeconds,
    publishMode: config.publishMode,
    dryRun: config.dryRun,
    enabledPlatforms: config.platforms
  }, null, 2));

  for (const stage of stages) {
    console.log(`[PLANNED] ${stage}`);
  }

  if (config.dryRun) {
    console.log("DRY_RUN is enabled. No content was generated or published.");
    console.log("Foundation check complete; production connectors are not implemented yet.");
    return;
  }

  throw new Error(
    "Live execution is intentionally blocked: trend, LLM, render, quality, storage, publishing and metrics adapters must be implemented and tested before enabling production."
  );
}

main().catch((error: unknown) => {
  console.error("Job failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
