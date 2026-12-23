import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listener) => listener());
window.addEventListener("popstate", tell);

const current = () => location.pathname.slice(base.length).replace(/\/$/, "") || "/";

export const usePath = () =>
  useSyncExternalStore((listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, current);

/** A link inside the site: no reload, and a normal link for a new tab. */
export function Link({ to, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const open = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
    event.preventDefault();
    history.pushState(null, "", base + to);
    tell();
    window.scrollTo(0, 0);
  };
  return <a href={base + to} onClick={open} {...rest} />;
}
