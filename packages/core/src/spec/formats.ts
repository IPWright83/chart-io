import { format } from "d3-format";
import { timeFormat } from "d3-time-format";

/**
 * The names of the available formats, as a function can't be included in JSON:
 * - `number` - 1,234.5
 * - `compact` - 1.2k
 * - `percent` - 0.25 becomes 25%
 * - `currency` - $1,234.50
 * - `date` - 31 Jan 2024
 * - `month` - Jan 2024
 * - `year` - 2024
 * - `time` - 13:45
 */
export type ISpecFormat = "number" | "compact" | "percent" | "currency" | "date" | "month" | "year" | "time";

const formatNumber = format(",");
const formatCompact = format(".3~s");
const formatCurrency = format("$,.2f");

/**
 * Creates a formatter for numbers, that leaves any other values as they are
 * @param  formatter     Formats a number
 * @return               The formatter
 */
const createNumberFormatter = (formatter: (value: number) => string) => (value: unknown) =>
    typeof value === "number" ? formatter(value) : `${value}`;

/**
 * Creates a formatter for dates, that leaves any values which aren't a date as they are
 * @param  specifier     The D3 time format
 * @return               The formatter
 */
const createDateFormatter = (specifier: string) => {
    const formatter = timeFormat(specifier);

    return (value: unknown) => {
        // The values are only converted to a date for a time scale, but it could be a band scale instead
        const date = value instanceof Date ? value : parseSpecDate(value);
        return date ? formatter(date) : `${value}`;
    };
};

const FORMATTERS: Record<ISpecFormat, ReturnType<typeof createNumberFormatter>> = {
    number: createNumberFormatter(formatNumber),
    // D3 would also use a suffix for small numbers, e.g. 500m for 0.5
    compact: createNumberFormatter((value) =>
        Math.abs(value) < 1000 ? formatNumber(value) : formatCompact(value).replace("G", "B"),
    ),
    percent: createNumberFormatter(format(".0%")),
    currency: createNumberFormatter((value) => formatCurrency(value).replace(/\.00$/, "")),
    date: createDateFormatter("%-d %b %Y"),
    month: createDateFormatter("%b %Y"),
    year: createDateFormatter("%Y"),
    time: createDateFormatter("%H:%M"),
};

/**
 * Parses a date from a spec
 * @param  value     An ISO 8601 string (e.g. "2024-01-31"), or a timestamp in milliseconds
 * @return           The date, or undefined if it's not valid
 */
export function parseSpecDate(value: unknown): Date | undefined {
    if (typeof value !== "string" && typeof value !== "number") {
        return undefined;
    }

    if (typeof value === "string" && !/^\d{4}-\d{2}(-\d{2}(T.*)?)?$/.test(value)) {
        return undefined;
    }

    // JavaScript uses UTC for a string without a time, but the axis is drawn in the local time zone.
    // Without this the date would be a day early for anyone who's behind UTC
    const isDateOnly = typeof value === "string" && !value.includes("T");
    const date = new Date(isDateOnly ? `${value.length === 7 ? `${value}-01` : value}T00:00:00` : value);

    return isNaN(date.getTime()) ? undefined : date;
}

/**
 * Gets the function for a named format
 * @param  name     The name of the format
 * @return          Formats a value
 */
export function getSpecFormatter(name: ISpecFormat): (value: unknown) => string {
    return FORMATTERS[name];
}
