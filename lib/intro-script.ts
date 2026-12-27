export const KEY = 'corridor-intro';

/**
 * Runs in the page head, before anything is drawn, so a returning visitor never sees a flash of the intro.
 * A link to one door skips it too. Adding ?intro to the address plays it again.
 */
export const INTRO_SCRIPT = `try{if(!/[?&]intro\\b/.test(location.search)&&(location.hash||localStorage.getItem('${KEY}')))document.documentElement.dataset.intro='seen'}catch{}`;
