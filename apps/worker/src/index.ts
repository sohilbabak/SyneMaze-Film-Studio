import { DeterministicImageProvider, DeterministicSpeechProvider, DeterministicTextPlanner, DeterministicVideoProvider } from "@synemaze/providers";

const providers = [new DeterministicTextPlanner(), new DeterministicImageProvider(), new DeterministicVideoProvider(), new DeterministicSpeechProvider()];
console.log(`[SyneMaze worker] ${providers.length} deterministic providers ready. Redis queue wiring activates when REDIS_URL is configured.`);

if (process.env.REDIS_URL) {
  const { Queue } = await import("bullmq");
  const queue = new Queue("synemaze-generation", { connection: { url: process.env.REDIS_URL } });
  await queue.waitUntilReady();
  console.log("[SyneMaze worker] BullMQ queue connection ready.");
}

setInterval(() => undefined, 60_000).unref();
