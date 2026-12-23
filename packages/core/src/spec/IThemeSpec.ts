import type { IColor, ITheme } from "../types";

import type { ISpecColor } from "./ISpecColor";

// Makes every setting optional, and converts the colors to a plain string. This isn't JSDoc as it'd be
// used as the description for every one of the settings in the JSON Schema
type IPartialSettings<T> = T extends IColor
    ? ISpecColor
    : T extends (infer Item)[]
      ? IPartialSettings<Item>[]
      : T extends object
        ? { [Key in keyof T]?: IPartialSettings<T[Key]> }
        : T;

/**
 * Changes to make to one of the built in themes. This is based upon `ITheme`, so includes all of its settings
 */
export type IThemeSpec = IPartialSettings<ITheme> & {
    /**
     * The theme to use for any settings that aren't provided
     * @default "light"
     */
    base?: "light" | "dark";
};
