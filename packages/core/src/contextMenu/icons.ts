const DEFAULTS = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

/**
 * A ready-made set of small SVG icons, sized to fit an `IContextMenuItem`'s `icon` field, for the
 * default `<ContextMenu>` actions in `./actions`. Each is complete `<svg>` markup, sized and colored
 * by the menu itself - use these directly, or as a template for your own
 */
export const contextMenuIcons = {
    /** A magnifying glass with a minus - used for the "Reset zoom" action */
    resetZoom: `<svg ${DEFAULTS}>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <line x1="20" y1="20" x2="15.8" y2="15.8" />
        <line x1="7.5" y1="10.5" x2="13.5" y2="10.5" />
    </svg>`,

    /** Two curved arrows swapping direction - used for the "Pivot" action */
    pivot: `<svg ${DEFAULTS}>
        <path d="M4 8a6 6 0 0 1 10-4.5L17 6" />
        <path d="M17 2v4.5h-4.5" />
        <path d="M20 16a6 6 0 0 1-10 4.5L7 18" />
        <path d="M7 22v-4.5h4.5" />
    </svg>`,

    /** Three horizontal bars of different lengths - reads as a horizontal bar chart. Used as one of
     * the "Pivot" action's `activeSegments`, for the row-stacked-bar layout. Thicker than the default
     * `stroke-width`, and inset a bit further from the viewBox edges than a regular icon - this is a
     * mini segment of its own outer band, not a full-size icon, so it needs the extra weight/padding
     * to still read clearly at that size */
    pivotRows: `<svg ${DEFAULTS}>
        <line x1="4" y1="5" x2="9" y2="5" stroke-width="3" />
        <line x1="4" y1="12" x2="20" y2="12" stroke-width="3" />
        <line x1="4" y1="19" x2="13" y2="19" stroke-width="3" />
    </svg>`,

    /** Three vertical bars of different heights - reads as a vertical (column) bar chart. Used as
     * one of the "Pivot" action's `activeSegments`, for the column-stacked-bar layout. See `pivotRows`
     * for why it's thicker/more inset than a regular icon. Shifted 2px left of where the bars would
     * otherwise sit (evenly spaced across the viewBox) - its mini segment is a tilted wedge, not a
     * plain square, so a glyph centered in the viewBox itself reads as sitting too close to the
     * wedge's right edge */
    pivotColumns: `<svg ${DEFAULTS}>
        <line x1="3" y1="20" x2="3" y2="15" stroke-width="3" />
        <line x1="10" y1="20" x2="10" y2="4" stroke-width="3" />
        <line x1="17" y1="20" x2="17" y2="11" stroke-width="3" />
    </svg>`,

    /** A simple X - used as one of the "Pivot" action's `activeSegments` in place of
     * `pivotRows`/`pivotColumns` once already collapsed onto that axis, since selecting it then
     * cancels back to the grid rather than re-selecting the current layout. Matches `pivotRows`/`pivotColumns`' extra `stroke-width` so it reads
     * with the same visual weight in that slot */
    pivotCancel: `<svg ${DEFAULTS}>
        <line x1="5" y1="5" x2="19" y2="19" stroke-width="3" />
        <line x1="19" y1="5" x2="5" y2="19" stroke-width="3" />
    </svg>`,

    /** An outlined pentagon with a vertex highlighted - used for the "Draw polygon" action */
    drawPolygon: `<svg ${DEFAULTS}>
        <path d="M12 3 20 9.5 17 19H7L4 9.5Z" />
        <circle cx="12" cy="3" r="1.4" fill="currentColor" stroke="none" />
    </svg>`,

    /** An open eye - used for the "Show legend" action */
    eye: `<svg ${DEFAULTS}>
        <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
    </svg>`,

    /** An eye with a line through it - used for the "Hide legend" and "Hide data point" actions */
    eyeOff: `<svg ${DEFAULTS}>
        <path d="M3 3l18 18" />
        <path d="M10.6 5.2A10.6 10.6 0 0 1 12 5c6.2 0 10 7 10 7a17.7 17.7 0 0 1-3.4 4.3M6.7 6.7C4 8.5 2 12 2 12s3.8 7 10 7a9.7 9.7 0 0 0 4.3-1" />
        <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>`,

    /** A crosshair/target - used for the "Focus data point" action */
    focus: `<svg ${DEFAULTS}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </svg>`,

    /** A speech tag with a plus - used for the "Add annotation" action */
    annotation: `<svg ${DEFAULTS}>
        <path d="M4 5h16v10H11l-4 4v-4H4Z" />
        <path d="M9 10h6M12 7v6" />
    </svg>`,

    /** A funnel with a diagonal slash through it - used for the "Reset filters" action */
    resetFilters: `<svg ${DEFAULTS}>
        <path d="M3 4h18l-7 8v6l-4 2v-8Z" />
        <line x1="3" y1="21" x2="21" y2="3" />
    </svg>`,
};
