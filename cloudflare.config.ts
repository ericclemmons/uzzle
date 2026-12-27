import { defineConfig, exports } from "cf/config";

export default defineConfig({
	worker: {
		name: "uzzle",
		compatibilityDate: "2026-12-01",
		entrypoint: "src/worker.js",
		workersDev: true,
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: ["/api/*"],
		},
		exports: {
			// One per game room.
			Room: exports.durableObject({ storage: "sqlite" }),
		},
	},
});
