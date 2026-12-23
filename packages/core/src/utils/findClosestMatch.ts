/**
 * Calculates the Levenshtein distance, the number of single character edits required to change one
 * string into another
 * @param  a     The first string
 * @param  b     The second string
 * @return       The number of edits
 */
function getEditDistance(a: string, b: string): number {
    let previous = Array.from({ length: b.length + 1 }, (_, i) => i);

    for (let i = 1; i <= a.length; i++) {
        const current = [i];

        for (let j = 1; j <= b.length; j++) {
            const substitution = previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
            current[j] = Math.min(substitution, previous[j] + 1, current[j - 1] + 1);
        }

        previous = current;
    }

    return previous[b.length];
}

/**
 * Finds the most similar string to a value, used to provide suggestions for typos
 * @param  value          The value that was provided
 * @param  candidates     The set of valid values
 * @return                The closest match, or undefined if none of them are similar
 */
export function findClosestMatch(value: string, candidates: string[]): string | undefined {
    // Only allow around a third of the characters to differ, so we don't make wild suggestions. At
    // least one character always has to match
    const maxDistance = Math.min(Math.ceil(value.length / 3), value.length - 1);
    let closest: string | undefined;
    let closestDistance = maxDistance + 1;

    for (const candidate of candidates) {
        const distance = getEditDistance(value.toLowerCase(), candidate.toLowerCase());

        if (distance < closestDistance) {
            closest = candidate;
            closestDistance = distance;
        }
    }

    return closest;
}

/**
 * Creates a hint for a value which isn't valid. Either the value that was probably intended, or
 * all of the values which could have been used
 * @param  value          The value that was provided
 * @param  candidates     The set of valid values
 * @return                The hint
 */
export function getSuggestion(value: string, candidates: string[]): string {
    const closest = findClosestMatch(value, candidates);

    return closest !== undefined
        ? `Did you mean "${closest}"?`
        : `Expected one of: ${candidates.map((c) => `"${c}"`).join(", ")}`;
}
