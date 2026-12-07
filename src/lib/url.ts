/**
 * Prefix a site-internal path with the configured base path.
 * withBase('/rules/combat/') -> '/my-repo/rules/combat/' when base is '/my-repo'.
 * Always use this for internal links and asset URLs; never hardcode the base.
 */
export function withBase(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

/** Strip the base path from a pathname, for "is this the current page?" checks. */
export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const rest = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return rest.startsWith('/') ? rest : `/${rest}`;
}
