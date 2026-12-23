import { generateLlms } from "./llms/generateLlms.mjs";

// Storybook isn't built for a pull request, so this ensures that the files can still be generated. It
// fails if a chart is missing an example. Use `--print` to view the content
try {
    for (const [fileName, content] of Object.entries(generateLlms())) {
        console.log(
            process.argv.includes("--print")
                ? `${"=".repeat(20)} ${fileName}\n${content}`
                : `Generated ${fileName} (${Math.round(content.length / 1024)}KB)`,
        );
    }
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
