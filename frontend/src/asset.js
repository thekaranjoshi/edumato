// Image paths in the data are relative ("images/..."), so they work under any base path.
export const asset = (path) => (/^https:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path}`);
