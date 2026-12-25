export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'taskflow-theme';

/**
 * Runs inline in <head> before first paint, so a saved light theme never flashes dark.
 * The server always renders `class="dark"`, which stays the default.
 */
export const themeInitScript = `try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='light')document.documentElement.classList.remove('dark')}catch(e){}`;
