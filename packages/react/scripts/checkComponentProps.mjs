/**
 * Ensures that the props for every public component are fully typed and documented, as they're used for
 * editor autocomplete and to generate the documentation. Run with `pnpm lint:props`
 */
import { getComponentProps } from "./getComponentProps.mjs";

/** Ignores differences in quotes & brackets when comparing a documented default to the actual one */
const normalize = (value) => value.replace(/['"`{}\s;]/g, "");

/** A default that can be compared to its documentation, rather than being a variable or an expression */
const isLiteral = (value) => /^(-?[\d.]+|true|false|"[^"]*")$/.test(value);

/**
 * Finds the problems with the documentation of a single prop
 * @param  prop     The prop to check
 * @return          The set of problems
 */
function getPropProblems({ defaultValue, description, hasAny, implementationDefaults }) {
    const problems = [];
    // Setting a prop to undefined/null by default is the same as it having no default
    const actualDefaults = implementationDefaults.filter((d) => !["undefined", "null"].includes(d));

    if (!description) {
        problems.push("is missing a description, add a JSDoc comment to it");
    }

    if (hasAny && !/`any`/.test(description)) {
        problems.push("uses `any`, use a specific type or explain why `any` is necessary in the description");
    }

    if (actualDefaults.length > 0) {
        if (defaultValue === undefined && !/defaults? to/i.test(description)) {
            problems.push(`defaults to ${actualDefaults.join(" or ")}, but has no @default tag`);
        }

        if (
            defaultValue !== undefined &&
            actualDefaults.every(isLiteral) &&
            !actualDefaults.some((d) => normalize(d) === normalize(defaultValue))
        ) {
            problems.push(`is documented as "@default ${defaultValue}", but defaults to ${actualDefaults.join(" or ")}`);
        }
    }

    return problems;
}

const components = getComponentProps();
const errors = new Set();

for (const component of components) {
    if (component.isUntyped) {
        errors.add(`${component.source} - the props for <${component.name}> are untyped`);
    }

    if (!component.description) {
        errors.add(`${component.source} - <${component.name}> is missing a description, add a JSDoc comment to its export`);
    }

    // Props are often shared between components, the Set ensures that they're only reported once
    for (const prop of component.props) {
        getPropProblems(prop).forEach((problem) => errors.add(`${prop.source} - "${prop.name}" ${problem}`));
    }
}

if (components.length === 0) {
    errors.add("No components were found");
}

if (errors.size > 0) {
    console.error([...errors].sort().join("\n"));
    console.error(`\n${errors.size} problem(s) found with the props of public components`);
    process.exitCode = 1;
} else {
    console.log(`Checked the props for ${components.length} components`);
}
