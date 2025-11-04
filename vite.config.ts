import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import babel from "vite-plugin-babel";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
	plugins: [
		babel({
			babelConfig: {
				plugins: ["babel-plugin-react-compiler"],
			},
		}),
		tailwindcss(),
		reactRouter(),
		tsconfigPaths(),
	],
});
