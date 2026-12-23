import { formatSpecError, validateChartSpec } from "@chart-io/core";
import type { IChartSpec } from "@chart-io/core";

import React, { useMemo, useState } from "react";

import { ChartFromSpec } from "../lib/components";

export interface ISpecEditorProps {
    /**
     * The spec to start with
     */
    initialSpec: IChartSpec;
}

/**
 * Parses & validates the JSON for a chart spec
 * @param  json     The JSON
 * @return          The spec if it's valid, along with any errors
 */
function parseSpec(json: string): { spec?: IChartSpec; errors: string[] } {
    try {
        const spec = JSON.parse(json);
        const errors = validateChartSpec(spec).map(formatSpecError);
        return { spec: errors.length === 0 ? spec : undefined, errors };
    } catch (error) {
        return { errors: [error.message] };
    }
}

/**
 * An editor for the JSON of a chart spec, which shows either the chart or any errors beside it
 * @param  props       The set of React properties
 * @return             The SpecEditor component
 */
export function SpecEditor({ initialSpec }: ISpecEditorProps) {
    const [json, setJson] = useState(() => JSON.stringify(initialSpec, undefined, 2));
    const { spec, errors } = useMemo(() => parseSpec(json), [json]);

    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontFamily: "sans-serif" }}>
            <textarea
                aria-label="Chart spec"
                spellCheck={false}
                value={json}
                onChange={(e) => setJson(e.target.value)}
                style={{ width: 380, height: 520, fontFamily: "monospace", fontSize: 12, boxSizing: "border-box" }}
            />
            <div style={{ flex: "1 1 500px" }}>
                {spec && <ChartFromSpec spec={spec} />}
                {errors.length > 0 && (
                    <ul role="alert" style={{ color: "#c0392b", fontFamily: "monospace", fontSize: 13 }}>
                        {errors.map((error, i) => (
                            <li key={i}>{error}</li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
