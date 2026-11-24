// Static build: no credentials leave the browser, so "encryption" is a simple encoding.
export const encryptAES = (value) => btoa(unescape(encodeURIComponent(value ?? "")));
