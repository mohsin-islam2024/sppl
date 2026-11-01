import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Takes the visitor back to the top of the page when they move to another page.
 *
 * A single-page app swaps the content but leaves the browser's scroll position
 * alone, so following a footer link from the bottom of one page landed at the
 * bottom of the next, and nothing on screen said the page had changed.
 *
 * Three cases are deliberately left alone:
 *
 *  - Back and forward (POP): the browser puts the visitor back where they were.
 *  - A change that only touches the query string (switching season, picking a
 *    fixtures tab, filtering players): the visitor is already reading the page and
 *    jumping to the top would throw that away.
 *  - A link with a #hash: scroll to that element when it exists.
 *
 * Clicking a link to the page you are already on does scroll to the top, which is
 * the answer a visitor is looking for when they press it.
 */
export default function ScrollToTop() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previous = useRef({ pathname: null, search: null });

  useEffect(() => {
    const last = previous.current;
    previous.current = { pathname: location.pathname, search: location.search };

    if (navigationType === 'POP') return;

    const onlyQueryChanged = last.pathname === location.pathname && last.search !== location.search;
    if (onlyQueryChanged) return;

    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }

    // `instant` overrides the smooth scrolling set on <html>: a page change should
    // land at the top at once, not glide there while the new content is rendering.
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      // An older browser that rejects the `instant` option: the plain call is enough.
      window.scrollTo(0, 0);
    }
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
