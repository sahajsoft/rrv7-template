import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["app/**/*.test.ts", "app/**/*.test.tsx"],
		exclude: ["tests/**/*", "node_modules/**/*"],
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./app"),
		},
	},
});
