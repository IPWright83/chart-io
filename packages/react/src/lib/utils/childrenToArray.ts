import React from "react";

/**
 * Flattens the React children into a single array, looking inside of any nested arrays and React
 * Fragments. Anything that wouldn't be rendered (e.g. null from a conditional) is left out
 * @param {any} children    A single React component, or several React child components
 * @returns                 The children as a flat array
 */
export function childrenToArray(children: any): any[] {
    if (children === null || children === undefined || typeof children === "boolean") {
        return [];
    }

    if (Array.isArray(children)) {
        return children.flatMap(childrenToArray);
    }

    if (children.type === React.Fragment) {
        return childrenToArray(children.props.children);
    }

    return [children];
}
