// Bundlers replace the whole of `process.env.NODE_ENV`, so `process` itself often doesn't exist
declare const process: { env: { NODE_ENV?: string } };

/**
 * Determines whether this is a development build, in which case any additional checks to help
 * track down configuration mistakes should be used
 * @return     True for development builds, false for production ones or if it can't be determined
 */
function getIsDevelopment(): boolean {
    try {
        return process.env.NODE_ENV !== "production";
    } catch {
        return false;
    }
}

/**
 * Is this a development build?
 */
export const IS_DEVELOPMENT = getIsDevelopment();
