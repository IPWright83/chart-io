import { color } from "d3-color";

/**
 * The parts of a JSON Schema that are supported by the validation
 */
export interface IJsonSchema {
    $ref?: string;
    $schema?: string;
    definitions?: Record<string, IJsonSchema>;
    description?: string;
    default?: unknown;
    type?: string | string[];
    const?: unknown;
    enum?: unknown[];
    format?: string;
    anyOf?: IJsonSchema[];
    properties?: Record<string, IJsonSchema>;
    required?: string[];
    additionalProperties?: boolean | IJsonSchema;
    items?: IJsonSchema;
    minItems?: number;
    minimum?: number;
}

/**
 * A problem with a chart spec
 */
export interface ISpecError {
    /**
     * Where the problem is, e.g. `plots[0].ys[1]`. This is empty if it's the spec itself
     */
    path: string;
    /**
     * A description of the problem
     */
    message: string;
}

/**
 * Gets the path for a property of an object
 * @param  parent     The path of the object
 * @param  key        The name of the property
 * @return            The path of the property
 */
export function getPropertyPath(parent: string, key: string): string {
    if (!/^[\w$]+$/.test(key)) {
        return `${parent}[${JSON.stringify(key)}]`;
    }

    return parent ? `${parent}.${key}` : key;
}

/**
 * Gets the type of a value, using the names from JSON Schema
 * @param  value     The value
 * @return           The name of the type
 */
function getType(value: unknown): string {
    if (value === null) return "null";
    return Array.isArray(value) ? "array" : typeof value;
}

const TYPE_NAMES: Record<string, string> = {
    array: "an array",
    boolean: "true or false",
    null: "null",
    number: "a number",
    object: "an object",
    string: "a string",
};

/**
 * Creates a list for a message, e.g. `a, b or c`
 * @param  items     The items
 * @return           The text
 */
function toList(items: string[]): string {
    const unique = [...new Set(items)];
    return unique.length > 1 ? `${unique.slice(0, -1).join(", ")} or ${unique[unique.length - 1]}` : `${unique[0]}`;
}

/**
 * Describes the values that are allowed by a schema
 * @param  schema     The schema
 * @return            The descriptions
 */
function getAllowed(schema: IJsonSchema): string[] {
    if (schema.const !== undefined) return [JSON.stringify(schema.const)];
    if (schema.enum) return schema.enum.map((value) => JSON.stringify(value));
    return [schema.type].flat().map((type) => TYPE_NAMES[type]);
}

/**
 * Validates a value using a JSON Schema. Only the features which are used by the schema for a chart are
 * supported, as this is much smaller than a complete validator
 * @param  value          The value to validate
 * @param  schema         The schema for the value
 * @param  root           The root schema, which contains the definitions
 * @param  path           The path to the value
 * @return                Any problems with the value
 */
export function validateSchema(value: unknown, schema: IJsonSchema, root = schema, path = ""): ISpecError[] {
    const resolve = (s: IJsonSchema): IJsonSchema =>
        s.$ref ? resolve(root.definitions[s.$ref.replace("#/definitions/", "")]) : s;

    const { anyOf, items, minItems, minimum, format, properties = {}, required = [], ...resolved } = resolve(schema);

    if (anyOf) {
        return validateAnyOf(value, anyOf.map(resolve), root, path);
    }

    const isAllowed =
        resolved.const !== undefined
            ? value === resolved.const
            : resolved.enum
              ? resolved.enum.includes(value)
              : [resolved.type].flat().includes(getType(value));

    if (!isAllowed) {
        return [{ path, message: `${describe(value)} isn't valid, it needs to be ${toList(getAllowed(resolved))}` }];
    }

    if (typeof value === "number" && (!Number.isFinite(value) || value < minimum)) {
        return [{ path, message: `${value} isn't valid, it needs to be a number of at least ${minimum ?? 0}` }];
    }

    if (format === "color" && !color(value as string)) {
        return [{ path, message: `${describe(value)} isn't a color, use one such as "steelblue" or "#4682b4"` }];
    }

    if (Array.isArray(value)) {
        if (value.length < minItems) {
            return [{ path, message: `needs at least ${minItems} ${minItems === 1 ? "item" : "items"}` }];
        }

        return items ? value.flatMap((item, i) => validateSchema(item, items, root, `${path}[${i}]`)) : [];
    }

    if (getType(value) !== "object") {
        return [];
    }

    const { additionalProperties } = resolved;
    const missing = required
        .filter((key) => value[key] === undefined)
        .map((key) => ({ path: getPropertyPath(path, key), message: "is required" }));

    const errors = Object.entries(value)
        // JavaScript objects often have properties which are undefined, but they don't exist in JSON
        .filter(([, propertyValue]) => propertyValue !== undefined)
        .flatMap(([key, propertyValue]) => {
            const propertyPath = getPropertyPath(path, key);
            const propertySchema = Object.prototype.hasOwnProperty.call(properties, key)
                ? properties[key]
                : additionalProperties;

            if (propertySchema === false) {
                const available = Object.keys(properties).filter((name) => name !== "$schema");
                return [{ path: propertyPath, message: `isn't supported, the options are ${toList(available)}` }];
            }

            return typeof propertySchema === "object"
                ? validateSchema(propertyValue, propertySchema, root, propertyPath)
                : [];
        });

    return [...missing, ...errors];
}

/**
 * Validates a value that has multiple valid schemas, reporting the problems with the one that it was
 * intended to be rather than for all of them
 * @param  value       The value to validate
 * @param  options     The schemas
 * @param  root        The root schema, which contains the definitions
 * @param  path        The path to the value
 * @return             Any problems with the value
 */
function validateAnyOf(value: unknown, options: IJsonSchema[], root: IJsonSchema, path: string): ISpecError[] {
    const isObject = getType(value) === "object";

    // Each type of plot has a different value for its `type`
    if (isObject && options.every((option) => option.properties?.type?.const !== undefined)) {
        const type = (value as { type?: unknown }).type;
        const option = options.find((o) => o.properties.type.const === type);
        if (option) {
            return validateSchema(value, option, root, path);
        }

        const types = toList(options.map((o) => JSON.stringify(o.properties.type.const)));
        const message = type === undefined ? `is required, use ${types}` : `${describe(type)} isn't valid, use ${types}`;
        return [{ path: getPropertyPath(path, "type"), message }];
    }

    const objectOption = isObject && options.find((option) => option.type === "object");
    if (objectOption) {
        return validateSchema(value, objectOption, root, path);
    }

    if (options.some((option) => validateSchema(value, option, root, path).length === 0)) {
        return [];
    }

    return [{ path, message: `${describe(value)} isn't valid, it needs to be ${toList(options.flatMap(getAllowed))}` }];
}

/**
 * Describes a value for a message
 * @param  value     The value
 * @return           The value itself, or the type for anything that could be long
 */
function describe(value: unknown): string {
    const type = getType(value);
    return ["array", "object", "function"].includes(type) ? `${TYPE_NAMES[type] ?? "a function"}` : JSON.stringify(value) ?? type;
}
