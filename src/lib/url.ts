const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Base-aware internal URL: url('tours/x/'), url('#compare'), url() for home. */
export const url = (path = '') => `${base}/${path}`;
