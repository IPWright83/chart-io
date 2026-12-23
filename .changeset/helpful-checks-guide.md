---
"@chart-io/core": minor
"@chart-io/react": minor
---

Development builds now report common mistakes with a specific error code, and suggest how to fix them:

-   `E009` - a plot isn't inside of a matching chart
-   `E010` - a plot is missing an axis
-   `W012` - a field doesn't exist in the data, e.g. `Did you mean "costs"?`
-   `W013` - the values don't suit the `scaleType` of the axis
-   `W014` - a plot didn't receive the chart level props
-   `W015` - the `width` or `height` of the chart is zero or missing
-   `W016` - the theme contains an invalid value

`E001` is now also reported when a column or bar would have had a negative width
