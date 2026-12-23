import React from "react";

/**
 * Adds some additional props to all the children, including those within a React Fragment
 * @param  children                        The children of the component
 * @param  extendedProps                   The additional properties to add
 * @return                                 The new children
 */
export function extendChildrenProps(children: any, extendedProps: any): any[] {
    // Children can contain arrays within there, so we want to flatten
    // out the structure so that cloning works correctly
    return [children ?? []].flat(Infinity).map((child: any, index) => {
        if (!React.isValidElement(child)) {
            return child;
        }

        // A Fragment can't accept any props itself, so it's the children that need extending. The Fragment
        // is kept (rather than flattened) to avoid changing the keys of its siblings when its content changes
        if (child.type === React.Fragment) {
            const { children } = child.props as React.PropsWithChildren;
            return React.cloneElement(child, { key: index }, extendChildrenProps(children, extendedProps));
        }

        return React.cloneElement(child, { ...extendedProps, key: index });
    });
}
