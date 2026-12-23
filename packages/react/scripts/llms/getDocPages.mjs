import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const DOCS_URL = "https://ipwright83.github.io/chart-io/";

const sourceRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../src");
const examplesRoot = resolve(sourceRoot, "storybook/examples");

/**
 * Finds all the files with a particular extension
 * @param  directory     The directory to search, including any within it
 * @param  extension     The file extension
 * @return               The full paths of the files, in a stable order
 */
function findFiles(directory, extension) {
    return readdirSync(directory, { withFileTypes: true, recursive: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
        .map((entry) => resolve(entry.parentPath ?? entry.path, entry.name))
        .sort();
}

/**
 * Applies a function to the parts of some markdown that aren't code
 * @param  markdown     The markdown
 * @param  transform    Transforms a section of markdown
 * @return              The updated markdown
 */
function mapOutsideCode(markdown, transform) {
    return markdown
        .split(/(^```[\s\S]*?^```$)/m)
        .map((section, index) => (index % 2 === 0 ? transform(section) : section))
        .join("");
}

/**
 * Converts an MDX page from Storybook to plain markdown. This removes anything that requires
 * Storybook to render, and ensures that any links still work outside of it
 * @param  mdx              The content of the page
 * @param  headingLevel     The level to use for the title of the page
 * @return                  The markdown
 */
export function toMarkdown(mdx, headingLevel = 1) {
    return mapOutsideCode(mdx.replace(/\r\n/g, "\n"), (section) =>
        section
            .replace(/^import .*$/gm, "")
            .replace(/^<(Meta|Canvas|Story)\b.*\/>$/gm, "")
            .replace(/^<br ?\/>$/gm, "")
            .replace(/^#+(?= )/gm, (hashes) => "#".repeat(Math.min(hashes.length + headingLevel - 1, 6)))
            .replace(/\]\((?:\/|\.\/)?\?path=/g, `](${DOCS_URL}?path=`)
            .replace(/\]\(\/docs\//g, `](${DOCS_URL}?path=/docs/`),
    )
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

/**
 * Gets the first sentence of some text as a single line, for use as a description
 * @param  text     The text
 * @return          The first sentence, without any links or trailing punctuation
 */
export function getFirstSentence(text) {
    const [sentence] = text
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/\s+/g, " ")
        .trim()
        .split(/(?<!\b(?:e\.g|i\.e|etc))[.:] (?=[A-Z`<@])/);

    return sentence.replace(/[.:]$/, "");
}

/**
 * Gets the first paragraph of text from a page
 * @param  markdown     The markdown of the page
 * @return              The first paragraph that isn't a heading, quote, list, table or code
 */
function getFirstParagraph(markdown) {
    return markdown.split(/\n\s*\n/).find((block) => !/^\s*([#>|]|- |```)/.test(block)) ?? "";
}

/**
 * Reads all of the examples, which are named after the docs page that they're for (e.g. `Column.tsx`).
 * A page can have multiple by including a suffix (e.g. `Column.Stacked.tsx`)
 * @return     The examples, with the code as it'd be written by somebody using the package
 */
function getExamples() {
    return findFiles(examplesRoot, ".tsx")
        .filter((file) => !file.endsWith(".unit.tsx"))
        .map((file) => {
            const [, comment, code] = readFileSync(file, "utf8").match(/^\/\*\*\n([\s\S]*?)\n \*\/\n([\s\S]*)$/) ?? [];
            if (!comment) {
                throw new Error(`${file} needs to start with a JSDoc comment describing the chart`);
            }

            const [page, ...suffix] = basename(file, ".tsx").split(".");
            return {
                page,
                isVariant: suffix.length > 0,
                description: comment.replace(/^ \* ?/gm, "").replace(/\s+/g, " ").trim(),
                code: code.replace(/"(\.\.\/)+lib"/, '"@chart-io/react"').trim(),
            };
        })
        .sort((a, b) => a.isVariant - b.isVariant);
}

/**
 * Reads all of the documentation pages that are written for Storybook
 * @return     The set of pages, in order of their title
 */
export function getDocPages() {
    const examples = getExamples();
    const pages = findFiles(sourceRoot, ".mdx").map((file) => {
        const mdx = readFileSync(file, "utf8");
        const title = mdx.match(/<Meta title="(.*?)"/)?.[1];
        if (!title) {
            throw new Error(`${file} is missing the title for its <Meta>`);
        }

        const name = title.split("/").at(-1);
        const pageExamples = title.startsWith("Charts/") ? examples.filter((e) => e.page === name) : [];

        // This has to match how Storybook generates the id of a page
        const id = title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        return {
            title,
            name,
            mdx,
            url: `${DOCS_URL}?path=/docs/${id}--docs`,
            heading: mdx.match(/^# (.*)$/m)?.[1].trim() ?? name,
            description: pageExamples[0]?.description ?? getFirstSentence(getFirstParagraph(toMarkdown(mdx))),
            examples: pageExamples,
        };
    });

    const problems = [
        ...pages
            .filter((page) => page.title.startsWith("Charts/") && page.examples.length === 0)
            .map((page) => `The "${page.title}" page needs an example, add src/storybook/examples/${page.name}.tsx`),
        ...examples
            .filter((example) => !pages.some((page) => page.examples.includes(example)))
            .map((example) => `The "${example.page}" example doesn't match the name of any chart's docs page`),
    ];

    if (problems.length > 0) {
        throw new Error(problems.join("\n"));
    }

    return pages.sort((a, b) => a.title.localeCompare(b.title));
}
