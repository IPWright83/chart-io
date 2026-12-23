import { generateLlms } from "./generateLlms.mjs";

/**
 * Adds `llms.txt` & `llms-full.txt` to the root of the Storybook, so that they're always built and
 * deployed with the docs
 * @return     The Vite plugin
 */
export function viteLlmsPlugin() {
    return {
        name: "chart-io:llms",
        generateBundle() {
            for (const [fileName, source] of Object.entries(generateLlms())) {
                this.emitFile({ type: "asset", fileName, source });
            }
        },
        configureServer(server) {
            server.middlewares.use((request, response, next) => {
                const fileName = request.url?.split("?")[0].slice(1);
                if (!["llms.txt", "llms-full.txt"].includes(fileName)) {
                    return next();
                }

                response.setHeader("Content-Type", "text/plain; charset=utf-8");
                response.end(generateLlms()[fileName]);
            });
        },
    };
}
