/**
 * Shows a value reducing through each stage of a process. Use `<Pyramid>` for the same chart turned upside down.
 */
import React from "react";
import { Funnel } from "../../lib";

const data = [
    { stage: "Visited", users: 1000 },
    { stage: "Signed Up", users: 400 },
    { stage: "Purchased", users: 120 },
];

export const FunnelExample = () => <Funnel data={data} category="stage" value="users" width={500} height={400} />;
