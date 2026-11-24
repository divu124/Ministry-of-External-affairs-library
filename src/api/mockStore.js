// Tiny in-memory "database" used by the static build.
// Everything lives in module scope: add / edit / delete work during a session and reset on reload.

const LATENCY_MS = 150;

export const wait = (value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), LATENCY_MS));

export const clone = (value) => JSON.parse(JSON.stringify(value));

const origin = typeof window !== "undefined" ? window.location.origin : "";

// Absolute URL of a bundled placeholder file in /public/mock
export const asset = (name) => `${origin}/mock/${name}`;

export const sameId = (a, b) => String(a) === String(b);

// Reads a FormData (or plain object) into { fields, files }.
// JSON string parts named "data" / "content" are merged into the fields.
export const parseForm = (input) => {
  const fields = {};
  const files = {};

  if (typeof FormData !== "undefined" && input instanceof FormData) {
    for (const [key, value] of input.entries()) {
      if (typeof File !== "undefined" && value instanceof File) {
        (files[key] = files[key] || []).push(value);
      } else {
        fields[key] = value;
      }
    }
    ["data", "content"].forEach((key) => {
      if (typeof fields[key] === "string") {
        try {
          Object.assign(fields, JSON.parse(fields[key]));
          delete fields[key];
        } catch {
          /* not JSON, keep as is */
        }
      }
    });
  } else {
    Object.assign(fields, input || {});
  }

  return { fields, files };
};

export const firstFile = (files, key) => (files[key] && files[key][0]) || null;

export const blobUrl = (file) => (file ? URL.createObjectURL(file) : "");

// Collection with auto-increment ids, newest rows first.
export const createCollection = (seed = []) => {
  let rows = clone(seed);
  let nextId = rows.reduce((max, row) => Math.max(max, Number(row.id) || 0), 0) + 1;

  return {
    all: () => clone(rows),
    get: (id) => clone(rows.find((row) => sameId(row.id, id)) || null),
    add: (row) => {
      const created = { ...row, id: nextId++ };
      rows = [created, ...rows];
      return clone(created);
    },
    update: (id, patch) => {
      rows = rows.map((row) => (sameId(row.id, id) ? { ...row, ...patch, id: row.id } : row));
      return clone(rows.find((row) => sameId(row.id, id)) || null);
    },
    remove: (id) => {
      rows = rows.filter((row) => !sameId(row.id, id));
      return true;
    },
    replaceAll: (next) => {
      rows = clone(next);
    },
  };
};
