import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createGenerator } from "ts-json-schema-generator";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const schemaPath = resolve(packageRoot, "src/spec/chartSpec.schema.json");

// The JSON Schema for a chart spec comes from the TypeScript types, so that they always match. The file
// is committed as it's used by the validation, use `--check` to ensure that it's up to date
const schema = createGenerator({
    path: resolve(packageRoot, "src/spec/IChartSpec.ts"),
    tsconfig: resolve(packageRoot, "tsconfig.json"),
    type: "IChartSpec",
    skipTypeCheck: true,
}).createSchema("IChartSpec");

const content = `${JSON.stringify(schema, undefined, 4)}\n`;

if (!process.argv.includes("--check")) {
    writeFileSync(schemaPath, content);
    console.log("Generated chartSpec.schema.json");
} else if (!existsSync(schemaPath) || readFileSync(schemaPath, "utf8") !== content) {
    console.error("chartSpec.schema.json doesn't match the types, run `pnpm schema` in packages/core to update it");
    process.exitCode = 1;
}
