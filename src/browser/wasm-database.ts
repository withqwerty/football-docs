/**
 * Opens the docs index in the browser with SQLite compiled to WebAssembly, and
 * wraps it so that it looks like node:sqlite's DatabaseSync for the read-only
 * calls the docs tools make (prepare().all/get, exec, close). The tools in
 * src/tools.ts and src/metrics.ts then run unchanged.
 */

import type { Sqlite3Static } from "@sqlite.org/sqlite-wasm";
import { DATA_SCHEMA_VERSION, hardenConnection, readMeta } from "../data-format.js";
import type { Database } from "../sqlite.js";

const GZIP_MAGIC = [0x1f, 0x8b];

/**
 * The index is published gzipped (docs.db.gz) because static hosts do not
 * compress .db files. A server that sends it with Content-Encoding: gzip has
 * already unpacked it, so unpack only when the bytes are still gzip.
 */
export async function gunzipIfNeeded(bytes: Uint8Array): Promise<Uint8Array> {
  if (bytes[0] !== GZIP_MAGIC[0] || bytes[1] !== GZIP_MAGIC[1]) return bytes;
  const stream = new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

export function openIndexBytes(sqlite3: Sqlite3Static, bytes: Uint8Array): Database {
  // A Uint8Array view that is not the whole buffer (Node's Buffer is one) is
  // refused by allocFromTypedArray, so copy into a plain array first.
  const plain = new Uint8Array(bytes.byteLength);
  plain.set(bytes);

  const db = new sqlite3.oo1.DB();
  const pointer = sqlite3.wasm.allocFromTypedArray(plain);
  const rc = sqlite3.capi.sqlite3_deserialize(
    db,
    "main",
    pointer,
    plain.byteLength,
    plain.byteLength,
    sqlite3.capi.SQLITE_DESERIALIZE_FREEONCLOSE | sqlite3.capi.SQLITE_DESERIALIZE_READONLY,
  );
  db.checkRc(rc);

  const bind = (params: unknown[]) => (params.length > 0 ? (params as never) : undefined);
  const wrapped = {
    prepare(sql: string) {
      return {
        all: (...params: unknown[]) => db.selectObjects(sql, bind(params)),
        get: (...params: unknown[]) => db.selectObject(sql, bind(params)),
        run: () => {
          throw new Error("the docs index is read-only in the browser");
        },
      };
    },
    exec(sql: string) {
      db.exec(sql);
    },
    close() {
      db.close();
    },
  } as unknown as Database;

  hardenConnection(wrapped);
  const meta = readMeta(wrapped);
  if (!meta || meta.schemaVersion !== DATA_SCHEMA_VERSION) {
    wrapped.close();
    throw new Error(`docs index schema ${meta?.schemaVersion ?? "missing"}, this build reads ${DATA_SCHEMA_VERSION}`);
  }
  return wrapped;
}
