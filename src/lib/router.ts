import { useEffect, useState } from 'react';

const ROUTE_EVENT = 'app:navigate';
const basePath = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function normalizeAppPath(rawPath: string): string {
  const withoutBase =
    basePath && rawPath.startsWith(basePath) ? rawPath.slice(basePath.length) || '/' : rawPath || '/';
  const cleaned = withoutBase.length > 1 ? withoutBase.replace(/\/+$/, '') : withoutBase;
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function resolveHref(to: string): string {
  const normalized = to.startsWith('/') ? to : `/${to}`;
  return `${basePath}${normalized}` || '/';
}

export function getCurrentRoute(): { path: string; search: string } {
  if (typeof window === 'undefined') {
    return { path: '/', search: '' };
  }
  return {
    path: normalizeAppPath(window.location.pathname),
    search: window.location.search,
  };
}

export function navigate(to: string) {
  const target = resolveHref(to);
  const current = `${window.location.pathname}${window.location.search}`;
  if (current !== target) {
    window.history.pushState(null, '', target);
  }
  window.dispatchEvent(new Event(ROUTE_EVENT));
  window.scrollTo(0, 0);
}

export function useRoute() {
  const [route, setRoute] = useState(getCurrentRoute);

  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const cleanTarget = resolveHref(window.location.hash.slice(1));
      window.history.replaceState(null, '', cleanTarget);
      setRoute(getCurrentRoute());
    }

    const sync = () => {
      setRoute(getCurrentRoute());
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', sync);
    window.addEventListener(ROUTE_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(ROUTE_EVENT, sync);
    };
  }, []);

  return route;
}
