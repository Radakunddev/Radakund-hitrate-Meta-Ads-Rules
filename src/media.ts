/**
 * Videos and pictures live apart from the code. VITE_MEDIA_BASE is their public
 * address; without it they are served from this site's own /media folder.
 */
const configured = import.meta.env.VITE_MEDIA_BASE?.replace(/\/$/, "");

export const media = (path: string) =>
  configured ? `${configured}/${path}` : `${import.meta.env.BASE_URL}media/${path}`;

/** The full address, for a prompt that is read outside the site. */
export const publicMedia = (path: string) => new URL(media(path), location.origin).href;
