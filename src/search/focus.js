/** DOM helpers for the catalog search. Used by the header and hero buttons, the "/" key and SearchBar. */

/** Id of the catalog search input. */
export const SEARCH_INPUT_ID = 'catalog-search';
/** Id of the suggestions listbox. */
export const SEARCH_LIST_ID = 'catalog-search-list';

const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

/** Scrolls to the product list. Instant when the user prefers reduced motion. */
export function scrollToProducts() {
  document.getElementById('products')?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
}

/** Scrolls to the product list and focuses the search input. */
export function focusSearch() {
  scrollToProducts();
  document.getElementById(SEARCH_INPUT_ID)?.focus({ preventScroll: true });
}
