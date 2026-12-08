/**
 * @since 0.1.0-alpha
 *
 * @packageDocumentation
 */
/*!
 * @maddimathon/utility-astro@0.3.5
 * @license MIT
 */
/**
 * Sets up and manages the SettingsMenu component's js.
 *
 * @since 0.1.0-alpha
 */
export declare class SettingsMenu {
    #private;
    readonly cookieNamer: (attr: string) => string;
    /**
     * @since 0.1.0-beta.0
     */
    readonly opts: SettingsMenu.Opts<SettingsMenu.Selectors.Constructor> & {
        domain: undefined | string;
        path: string;
    };
    /**
     * Sets up a new instance.
     */
    static new(
    /**
     * The element on which to update data attributes to reflect settings values.
     */
    target: HTMLHtmlElement | HTMLBodyElement, 
    /**
     * The container containing all fieldsets in inputs for this menu.
     */
    menu: HTMLElement, { cookieNamer, ...opts }?: Partial<SettingsMenu.Opts<SettingsMenu.Selectors.Constructor>> & {
        cookieNamer?: (attr: string) => string;
    }): Promise<undefined | SettingsMenu>;
    /**
     * @since 0.1.0-alpha
     */
    readonly menu: HTMLElement;
    /**
     * Not to be used directly. Use {@link SettingsMenu.new} instead.
     */
    protected constructor(
    /**
     * @since 0.1.0-alpha
     * @since 0.1.0-beta.0 — Is now an object accepting many elements.
     */
    elements: {
        inputs: HTMLInputElement[];
        menu: HTMLElement;
        resetButton: HTMLButtonElement | null;
        target: HTMLHtmlElement | HTMLBodyElement;
    }, cookieNamer: (attr: string) => string, 
    /**
     * @since 0.1.0-beta.0
     */
    opts: SettingsMenu.Opts<SettingsMenu.Selectors.Constructor> & {
        domain: undefined | string;
        path: string;
    });
    /**
     * @since 0.1.0-beta.0
     */
    private _set_default;
    /**
     * @since 0.1.0-alpha
     * @since 0.1.0-beta.0 — Made async.
     */
    private _setup_attr_key;
    /**
     * Triggered by a click lisetener.
     *
     * @since 0.1.0-alpha
     */
    resetButtonClicked(): void;
    /**
     * A callback for when an input is selected.
     *
     * @since 0.1.0-alpha
     */
    settingSelected(input: HTMLInputElement): void;
    /**
     * @since 0.1.0-alpha
     */
    update_allInputs(): Promise<void>;
    /**
     * @since 0.3.5
     */
    protected _always_use_default_value(attr: string): boolean;
    /**
     * Get the current value for a setting, falling back to defaults.
     *
     * @since 0.3.5
     */
    protected _get_current_value(attr: string): null | string;
    /**
     * Prepares single inputs and sets its current values.
     *
     * @since 0.1.0-beta.0
     */
    protected _update_input(input: HTMLInputElement): Promise<void>;
}
/**
 * Utilities for the {@link SettingsMenu} class.
 *
 * @since 0.1.0-alpha
 */
export declare namespace SettingsMenu {
    /**
     * Initializes the given settings menu(s).
     *
     * @since 0.1.0-alpha
     * @since 0.1.0-beta.0 — Renamed from init to run. Changed third param from selector to opts (which contains selectors).
     */
    function run(settingsMenus: HTMLElement | NodeListOf<HTMLElement>, { targetElement, ...opts }?: Partial<SettingsMenu.Opts<SettingsMenu.Selectors.Mapper>> & {
        cookieNamer?: (attr: string) => string;
        targetElement?: HTMLHtmlElement | HTMLBodyElement | null;
    }): Promise<SettingsMenu[]>;
    /**
     * Adds a 'load' event listener that then {@link SettingsMenu.run}, querying
     * the document for settings menu containers to set them up as instances of
     * this class.
     *
     * @since 0.1.0-beta.0
     */
    function runOnLoad(opts?: Partial<SettingsMenu.Opts<SettingsMenu.Selectors.Mapper>>, attrsToSet?: string[]): Promise<SettingsMenu[]>;
    /**
     * Options for the configuration of {@link SettingsMenu} instances.
     *
     * @since 0.1.0-beta.0
     */
    interface Opts<T_Selectors extends SettingsMenu.Selectors.Constructor | SettingsMenu.Selectors.Mapper> {
        /**
         * Whether to create a cookie that caches the detected default value.
         *
         * @default 7
         *
         * @since 0.1.0-beta.0
         */
        cookieCacheExpireDays: number;
        /**
         * A prefix to use before cookie names when storing the settings values.
         *
         * @since 0.1.0-beta.0
         */
        cookiePrefix: string;
        /**
         * Outputs information to the console.
         *
         * @since 0.1.0-beta.0
         */
        debug?: undefined | boolean;
        /**
         * Whether to create a cookie that caches the detected default value.
         *
         * @since 0.1.0-beta.0
         */
        defaultCookieCache: boolean;
        /**
         * Whether to create a cookie that caches the detected default value.
         *
         * @default 7
         *
         * @since 0.3.3
         */
        defaultCookieCacheExpireDays: number;
        /**
         * Whether to output the results of constructing each toggle element as
         * it is made.
         *
         * @since 0.1.0-beta.0
         */
        logResults?: undefined | boolean;
        selectors?: undefined | T_Selectors;
    }
    /**
     * @since 0.1.0-beta.0
     */
    namespace Selectors {
        /**
         * @since 0.1.0-beta.0
         */
        interface Constructor {
            domainAttr?: undefined | string;
            inputs?: undefined | string;
            pathAttr?: undefined | string;
            resetButton?: undefined | string;
        }
        /**
         * @since 0.1.0-alpha
         * @since 0.1.0-beta.0 — Moved out of constructor to separate definition.
         */
        interface Mapper extends Omit<Constructor, 'resetButton'> {
            /**
             * @default
             * '[data-settings-reset]'
             *
             * @since 0.1.0-alpha
             */
            reset?: undefined | string | ((menuID?: string) => string);
            /**
             * The element on which to set settings attributes. Probably ':root' or 'body'.
             *
             * @default ':root'
             *
             * @since 0.1.0-beta.0
             */
            target?: undefined | string;
            /**
             * @default
             * `button[data-toggle-control=${ menuID }]`
             *
             * @since 0.1.0-alpha
             */
            toggle?: undefined | string | ((menuID?: string) => string);
        }
    }
}
