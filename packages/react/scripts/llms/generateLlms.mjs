import { createTypeProgram, getComponentProps } from "../getComponentProps.mjs";

import { DOCS_URL, getDocPages, toMarkdown } from "./getDocPages.mjs";
import { getThemeSettings, getTypeSources } from "./getTypes.mjs";

const SUMMARY =
    "A React & D3 charting library. Charts are composed from components: a chart provides the data, and the axes, plots & overlays inside of it refer to the fields within that data by name.";

const KEY_CONCEPTS = `
Things to know when writing code with chart-io:

- Import every component from \`@chart-io/react\`. It has no default export or CSS to import
- \`data\` is always a flat array of objects, and is given to the chart rather than to a plot
- Props such as \`x\`, \`y\` & \`ys\` are the **name of a field** in the data (e.g. \`y="sales"\`), not a value, function or \`dataKey\`
- XY plots (Line, Area, Bar, Column & Scatter) go inside of an \`<XYChart>\`, along with an \`<XAxis>\` & \`<YAxis>\`. Every field used by a plot has to be in the \`fields\` of an axis
- Radial plots (Pie, Donut, StackedDonut, Radar & RadialArea) go inside of a \`<RadialChart>\`
- All of the other charts (e.g. \`<Sankey>\` or \`<Treemap>\`) are used by themselves, and accept \`data\`, \`width\` & \`height\` directly
- Columns need \`scaleType="band"\` on the \`<XAxis>\`, and Bars need it on the \`<YAxis>\`
- For multiple series use the plural plot with \`ys\` (e.g. \`<Lines x="month" ys={["sales", "costs"]} />\`). Multiple \`<Columns>\` or \`<Bars>\` need either \`stacked\` or \`grouped\`, and stacked plots need \`aggregate\` on the value axis
- \`<XYChart>\` & \`<RadialChart>\` already include the legend, tooltips & markers, so there's no need to add them. The lower level \`<Chart>\` doesn't
- \`width\` & \`height\` are numbers in pixels, a chart doesn't resize itself to fit its parent
- \`plotMargin\` is the space for the axes, and defaults to 30 on each side. Increase it for long labels or an axis with a \`title\`, otherwise they'll be cut off
`.trim();

/** The most important pages, which don't start with a sentence that describes them */
const GUIDES = {
    Introduction: "An overview of the library and its key features",
    "Getting Started": "How to install the library and build your first chart",
    Theming: "How to style charts with a theme, and all of the settings that are available",
};

/**
 * Finds a page by its title
 * @param  pages     The docs pages
 * @param  title     The title of the page
 * @return           The page
 */
function getPage(pages, title) {
    const page = pages.find((p) => p.title === title);
    if (!page) {
        throw new Error(`The "${title}" page no longer exists, update scripts/llms/generateLlms.mjs`);
    }

    return page;
}

const COMPONENT_GROUPS = [
    { name: "Charts", folders: ["Chart", "XYChart", "RadialChart", "JsonChart"] },
    { name: "Plots & Self Contained Charts", folders: ["Plots"] },
    { name: "Axes", folders: ["Axis"] },
    { name: "Scales", folders: ["Scale"] },
    { name: "Other Components", folders: undefined },
];

/**
 * Formats some text for use within a table
 * @param  text     The text
 * @return          The text on a single line
 */
const toCell = (text) => text.replace(/\s+/g, " ").replace(/\|/g, "\\|");

/**
 * Formats some code for use within a table
 * @param  code     The code, some of the defaults are a description which already contains backticks
 * @return          The code on a single line
 */
const toCodeCell = (code) => (code.includes("`") ? toCell(code) : `\`${toCell(code)}\``);

/**
 * Creates a markdown table
 * @param  headings     The headings
 * @param  rows         The cells for each of the rows
 * @return              The markdown
 */
const toTable = (headings, rows) =>
    [headings, headings.map(() => "---"), ...rows].map((cells) => `| ${cells.join(" | ")} |`).join("\n");

/**
 * Creates a list of links to pages
 * @param  pages     The docs pages
 * @return           The markdown
 */
const toLinks = (pages) => pages.map((p) => `- [${p.heading}](${p.url}): ${p.description}`).join("\n");

/**
 * Splits up the errors & warnings into the code and its title
 * @param  page     The docs page
 * @return          The page to use in a list of links
 */
const toErrorLink = (page) => ({ ...page, heading: page.name, description: page.heading.replace(`${page.name} `, "") });

/**
 * Groups the components by the type of component, using the folder that they're in
 * @param  components     The set of components
 * @return                The groups with their components
 */
function groupComponents(components) {
    const getFolder = (component) => component.source.match(/\/components\/(\w+)/)?.[1];
    const knownFolders = COMPONENT_GROUPS.flatMap((group) => group.folders ?? []);

    return COMPONENT_GROUPS.map(({ name, folders }) => ({
        name,
        components: components.filter((component) =>
            folders ? folders.includes(getFolder(component)) : !knownFolders.includes(getFolder(component)),
        ),
    }));
}

/**
 * Documents a single component
 * @param  component     The component, along with its props
 * @return               The markdown
 */
function getComponentSection(component) {
    const props = [...component.props].sort((a, b) => b.required - a.required);
    const rows = props.map((prop) => [
        `\`${prop.name}\`${prop.required ? " (required)" : ""}`,
        toCodeCell(prop.type),
        prop.defaultValue ? toCodeCell(prop.defaultValue) : "",
        toCell(prop.description),
    ]);

    return [
        `#### \`<${component.name}>\``,
        component.description,
        rows.length > 0 ? toTable(["Prop", "Type", "Default", "Description"], rows) : "This component has no props.",
    ].join("\n\n");
}

/**
 * Generates the index of the documentation, following the format from https://llmstxt.org
 * @param  pages     The docs pages
 * @return           The content of the file
 */
function getIndex(pages) {
    const startsWith = (prefix) => pages.filter((page) => page.title.startsWith(prefix));
    const guides = Object.entries(GUIDES).map(([title, description]) => ({ ...getPage(pages, title), description }));
    const guideTitles = guides.map((page) => page.title);
    const errors = startsWith("Errors & Warnings/").filter((page) => /[EW]\d+$/.test(page.title));
    const charts = startsWith("Charts/");
    const components = startsWith("Components/");
    const others = pages.filter(
        (page) => !/^(Charts|Components|Errors & Warnings)\//.test(page.title) && !guideTitles.includes(page.title),
    );

    return [
        "# @chart-io/react",
        `> ${SUMMARY}`,
        `The pages below are part of a Storybook, so need a browser with JavaScript to view them. Everything required to use the library is in [llms-full.txt](${DOCS_URL}llms-full.txt) as plain text.`,
        KEY_CONCEPTS,
        "## Docs",
        [
            `- [Full API reference](${DOCS_URL}llms-full.txt): Every component with its props, an example for each type of chart, the theme and all of the error codes`,
            toLinks(guides),
        ].join("\n"),
        "## Charts",
        toLinks(charts),
        "## Components",
        toLinks(components),
        "## Errors & Warnings",
        toLinks(errors.map(toErrorLink)),
        "## Optional",
        toLinks(others),
    ].join("\n\n");
}

/**
 * Generates the full reference as a single file
 * @param  pages           The docs pages
 * @param  typeProgram     The TypeScript program and its type checker
 * @return                 The content of the file
 */
function getFullReference(pages, typeProgram) {
    const components = getComponentProps(typeProgram);
    if (components.length === 0) {
        throw new Error("No components were found");
    }

    const settings = getThemeSettings(typeProgram);
    const types = getTypeSources(
        typeProgram.program,
        [...components.flatMap((component) => component.props), ...settings].map(({ type }) => type),
        // These either have their own section, or are internal
        /^ITheme$|Props$|State/,
    );

    const examples = pages
        .filter((page) => page.examples.length > 0)
        .flatMap((page) => [
            `### ${page.name}`,
            ...page.examples.flatMap(({ description, code }) => [description, `\`\`\`tsx\n${code}\n\`\`\``]),
        ]);

    return [
        "# @chart-io/react",
        `> ${SUMMARY}`,
        KEY_CONCEPTS,
        toMarkdown(getPage(pages, "Getting Started").mdx, 2),
        "## Examples",
        "A minimal example for each type of chart.",
        ...examples,
        "## Components",
        ...groupComponents(components).flatMap((group) => [
            `### ${group.name}`,
            ...group.components.map(getComponentSection),
        ]),
        "## Theme",
        'The `theme` prop of a chart is either `"light"`, `"dark"` or a custom theme. A custom theme needs all of the required settings, so extend one of the built in themes:',
        [
            "```tsx",
            'import { themes } from "@chart-io/core";',
            "",
            'const theme = { ...themes.light, background: "#fafafa" };',
            "```",
        ].join("\n"),
        toTable(
            ["Setting", "Type", "Description"],
            settings.map((setting) => [
                `\`${setting.path}\`${setting.required ? "" : " (optional)"}`,
                toCodeCell(setting.type),
                toCell(setting.description),
            ]),
        ),
        "## Types",
        "The types which are used by the props above.",
        `\`\`\`ts\n${types.join("\n\n")}\n\`\`\``,
        "## Errors & Warnings",
        "These are logged to the console, prefixed with the code.",
        ...pages
            .filter((page) => /^Errors & Warnings\/.*[EW]\d+$/.test(page.title))
            .map((page) => toMarkdown(page.mdx, 3)),
    ].join("\n\n");
}

/**
 * Generates a reference for the library that's designed to be read by AI assistants. See https://llmstxt.org
 * @return     The content for each of the files
 */
export function generateLlms() {
    const pages = getDocPages();

    return {
        "llms.txt": `${getIndex(pages)}\n`,
        "llms-full.txt": `${getFullReference(pages, createTypeProgram())}\n`,
    };
}
