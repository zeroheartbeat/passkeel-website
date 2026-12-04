// pk-web: PassKeel's own account cryptography (passkeel-dev crates/pk-crypto, the code the
// app runs) compiled to WebAssembly (passkeel-dev DESIGN.md D567). The site serves the
// module from /pk-web/<hash>/ (content-addressed, built by passkeel-dev
// tools/build-pk-web.ps1) and checks it against the SRI hash in ./pkweb/manifest.js.
// Plain JS so the Node interop check (scripts/web-account.mjs) runs the very same code.
import init, { initSync } from './pkweb/pk_web.js';
import * as pk from './pkweb/pk_web.js';
import manifest from './pkweb/manifest.js';

export { manifest };

/** @type {Promise<typeof pk> | null} */
let ready = null;

/**
 * Loads the module once. In a browser it is fetched with its integrity hash; Node passes
 * the bytes.
 * @param {{ bytes?: Uint8Array }} [opts]
 * @returns {Promise<typeof pk>}
 */
export function loadPkWeb(opts = {}) {
  if (!ready) {
    ready = (async () => {
      if (opts.bytes) {
        initSync({ module: opts.bytes });
      } else {
        // The site's base path (empty on passkeel.com; a preview build may have one).
        // @ts-ignore: Vite sets import.meta.env; in Node it is undefined.
        const env = import.meta.env;
        const base = String((env && env.BASE_URL) || '/').replace(/\/$/, '');
        await init({ module_or_path: fetch(base + manifest.wasm, { integrity: manifest.integrity, credentials: 'same-origin' }) });
      }
      return pk;
    })();
    ready.catch(() => {
      ready = null;
    });
  }
  return ready;
}
