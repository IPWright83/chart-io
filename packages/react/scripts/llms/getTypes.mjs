import ts from "typescript";

/**
 * Determines whether a file belongs to one of our packages, rather than a dependency
 * @param  file     The TypeScript source file
 * @return          True if it's one of ours
 */
const isOurs = (file) => /\/packages\/(core|react)\/(src|dist)\//.test(file.fileName);

/**
 * Finds the declaration for each of the interfaces & types within our packages
 * @param  program     The TypeScript program
 * @return             The declarations by name
 */
function getDeclarations(program) {
    const declarations = new Map();

    for (const file of program.getSourceFiles().filter(isOurs)) {
        for (const statement of file.statements) {
            const isType = ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement);
            if (isType && !declarations.has(statement.name.text)) {
                declarations.set(statement.name.text, statement);
            }
        }
    }

    return declarations;
}

/**
 * Gets the source of every type that's used by a set of props, including those they refer to themselves
 * @param  program        The TypeScript program
 * @param  usedTypes      The types of the props, as they're written in the source
 * @param  exclude        Matches the names of any types to leave out
 * @return                The source for each of the types, in alphabetical order
 */
export function getTypeSources(program, usedTypes, exclude) {
    const declarations = getDeclarations(program);
    const sources = new Map();

    const addTypes = (text) => {
        for (const [name] of text.matchAll(/\bI[A-Z]\w*/g)) {
            const declaration = declarations.get(name);
            if (!declaration || sources.has(name) || exclude.test(name)) continue;

            const source = declaration
                .getText()
                .replace(/^(export |declare )+/, "")
                // Keep the comments, but only use a single line for short ones
                .replace(/\/\*\*\s*\n\s*\* ([^\n]*)\n\s*\*\//g, "/** $1 */");

            sources.set(name, source);
            addTypes(source.replace(/\/\*[\s\S]*?\*\//g, ""));
        }
    };

    usedTypes.forEach(addTypes);
    return [...sources.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([, source]) => source);
}

/**
 * Flattens the theme into a list of all the available settings
 * @param  typeProgram     The TypeScript program and its type checker
 * @return                 The path, type & description of each setting (e.g. `axis.stroke`)
 */
export function getThemeSettings({ program, checker }) {
    const theme = getDeclarations(program).get("ITheme");

    const getSettings = (type, parents) =>
        checker.getPropertiesOfType(type).flatMap((property) => {
            const path = [...parents, property.name];
            const propertyType = checker.getTypeOfSymbol(property);
            const members = propertyType.isUnion() ? propertyType.types : [propertyType];

            // Only expand objects that we've defined ourselves, e.g. not arrays or a D3 color
            const nested = members.filter(
                (member) =>
                    member.symbol?.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeLiteral) &&
                    member.symbol.declarations.every((d) => isOurs(d.getSourceFile())) &&
                    member.getCallSignatures().length === 0,
            );

            const [declaration] = property.declarations;
            const isObject = nested.length === members.filter((m) => !(m.flags & ts.TypeFlags.Undefined)).length;
            const setting = {
                path: path.join("."),
                type: isObject ? "object" : declaration.type.getText().replace(/\s+/g, " "),
                required: !(property.flags & ts.SymbolFlags.Optional),
                description: ts.displayPartsToString(property.getDocumentationComment(checker)).trim(),
            };

            return [setting, ...nested.flatMap((member) => getSettings(member, path))];
        });

    return getSettings(checker.getTypeAtLocation(theme), []);
}
