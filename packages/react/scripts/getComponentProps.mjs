import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = resolve(packageRoot, "../..");
const entryPoint = resolve(packageRoot, "src/lib/index.ts");

/** Props that React adds itself, rather than being part of our components */
const REACT_PROPS = ["key", "ref"];

/**
 * Gets the value of a JSDoc tag
 * @param  symbol     The TypeScript symbol
 * @param  name       The name of the tag
 * @return            The text of the tag, or undefined if it's not present
 */
function getTag(symbol, name) {
    const tag = symbol.getJsDocTags().find((t) => t.name === name);
    return tag ? ts.displayPartsToString(tag.text).trim() : undefined;
}

/**
 * Determines whether `any` is used anywhere directly within a type annotation
 * @param  symbol     The TypeScript symbol for the prop
 * @return            True if the prop is loosely typed
 */
function hasAny(symbol) {
    const containsAny = (node) =>
        node.kind === ts.SyntaxKind.AnyKeyword || !!ts.forEachChild(node, (child) => containsAny(child) || undefined);

    return (symbol.declarations ?? []).some((d) => d.type && containsAny(d.type));
}

/**
 * Finds the props type of a component from its call signature
 * @param  checker     The TypeScript type checker
 * @param  type        The type of the export
 * @return             The type of the props or undefined if the export isn't a component
 */
function getPropsType(checker, type) {
    for (const signature of type.getCallSignatures()) {
        const returnType = checker.typeToString(signature.getReturnType());

        if (/Element|ReactNode/.test(returnType) && signature.parameters.length <= 2) {
            const [props] = signature.parameters;
            return props ? checker.getTypeOfSymbol(props) : checker.getVoidType();
        }
    }

    return undefined;
}

/**
 * Finds the default values that the implementation gives to props when they are destructured, e.g.
 * `function Axis({ tickPadding = 3 }: IAxisProps)`
 * @param  program     The TypeScript program
 * @param  checker     The TypeScript type checker
 * @return             The set of defaults for each declaration of a prop
 */
function getImplementationDefaults(program, checker) {
    const defaults = new Map();

    const addBindings = (pattern, type) => {
        for (const element of pattern.elements) {
            const name = (element.propertyName ?? element.name).getText();
            if (!element.initializer) continue;

            for (const declaration of type.getProperty(name)?.declarations ?? []) {
                const values = defaults.get(declaration) ?? new Set();
                defaults.set(declaration, values.add(element.initializer.getText().replace(/\s+/g, " ")));
            }
        }
    };

    const visit = (node) => {
        if ((ts.isParameter(node) || ts.isVariableDeclaration(node)) && ts.isObjectBindingPattern(node.name)) {
            const typeSource = ts.isVariableDeclaration(node) ? node.initializer : node;
            if (typeSource) {
                addBindings(node.name, checker.getTypeAtLocation(typeSource));
            }
        }
        ts.forEachChild(node, visit);
    };

    program
        .getSourceFiles()
        .filter((file) => file.fileName.startsWith(resolve(packageRoot, "src")))
        .forEach(visit);

    return defaults;
}

/**
 * Loads the package using the TypeScript compiler, allowing the types to be inspected
 * @return     The TypeScript program and its type checker
 */
export function createTypeProgram() {
    const configPath = resolve(packageRoot, "tsconfig.json");
    const config = ts.parseJsonConfigFileContent(
        ts.readConfigFile(configPath, ts.sys.readFile).config,
        ts.sys,
        packageRoot,
    );

    const program = ts.createProgram([entryPoint], { ...config.options, noEmit: true, composite: false });
    return { program, checker: program.getTypeChecker() };
}

/**
 * Reads the props of every component that's publicly exported from the package, using the TypeScript
 * types and their JSDoc. This is used to keep the documentation of the props complete
 * @param  typeProgram     The TypeScript program and its type checker
 * @return                 The set of components, sorted by name
 */
export function getComponentProps({ program, checker } = createTypeProgram()) {
    const implementationDefaults = getImplementationDefaults(program, checker);
    const moduleSymbol = checker.getSymbolAtLocation(program.getSourceFile(entryPoint));

    return checker
        .getExportsOfModule(moduleSymbol)
        .filter((symbol) => /^[A-Z]/.test(symbol.name))
        .map((symbol) => (symbol.flags & ts.SymbolFlags.Alias ? [symbol.name, checker.getAliasedSymbol(symbol)] : [symbol.name, symbol]))
        .filter(([, symbol]) => symbol.flags & ts.SymbolFlags.Value && symbol.valueDeclaration)
        .map(([name, symbol]) => {
            const propsType = getPropsType(checker, checker.getTypeOfSymbolAtLocation(symbol, symbol.valueDeclaration));
            if (!propsType) {
                return undefined;
            }

            const props = checker
                .getPropertiesOfType(propsType)
                .filter((prop) => !REACT_PROPS.includes(prop.name))
                .map((prop) => {
                    const declaration = prop.valueDeclaration ?? prop.declarations?.[0];
                    const { line } = declaration
                        ? declaration.getSourceFile().getLineAndCharacterOfPosition(declaration.getStart())
                        : { line: 0 };

                    return {
                        name: prop.name,
                        // Prefer the type as it was written in the source, as it's much more readable than an expanded one
                        type:
                            declaration?.type?.getText().replace(/\s+/g, " ") ??
                            checker.typeToString(checker.getTypeOfSymbol(prop)),
                        required: !(prop.flags & ts.SymbolFlags.Optional),
                        description: ts.displayPartsToString(prop.getDocumentationComment(checker)).trim(),
                        defaultValue: getTag(prop, "default"),
                        implementationDefaults: [...(implementationDefaults.get(declaration) ?? [])],
                        hasAny: hasAny(prop),
                        source: declaration
                            ? `${relative(repoRoot, declaration.getSourceFile().fileName)}:${line + 1}`
                            : undefined,
                    };
                });

            return {
                name,
                isUntyped: !!(propsType.flags & ts.TypeFlags.Any),
                description: ts.displayPartsToString(symbol.getDocumentationComment(checker)).trim(),
                source: relative(repoRoot, symbol.valueDeclaration.getSourceFile().fileName),
                props,
            };
        })
        .filter((component) => component)
        .sort((a, b) => a.name.localeCompare(b.name));
}
