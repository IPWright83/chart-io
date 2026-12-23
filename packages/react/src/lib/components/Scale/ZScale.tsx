import React from "react";

import { AutoScale, IAutoScaleProps } from "./AutoScale";

import { useArray } from "../../hooks";

export interface IZScaleProps extends Omit<IAutoScaleProps, "range"> {
    /**
     * The range of pixel sizes that the scale maps values onto
     * @default [5, 25]
     */
    range?: number[];
}

/**
 * Represents a ZScale
 * @param  props   Props for the scale
 * @return         A scale component
 */
export function ZScale({ fields, scaleType, range = [5, 25], domain }: IZScaleProps) {
    const fieldsArray = useArray(fields);

    return <AutoScale fields={fieldsArray} range={range} domain={domain} scaleType={scaleType} />;
}
