/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "d1a061ea9b065a82fe4c06d59e500103"
  }, {
    "url": "pwa-512x512.png",
    "revision": "69b875638a92f280363841c37070ee34"
  }, {
    "url": "pwa-192x192.png",
    "revision": "7e8d6ee963cfb32b1aa8257cc99bad25"
  }, {
    "url": "index.html",
    "revision": "ee69b22052f729621e9f0f326043719d"
  }, {
    "url": "icon.svg",
    "revision": "82b420920b14fee97ef612fd0164f7ad"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "acb19476c88dae5c19452ae6a0cf11ff"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/pwa-192x192-D2jyRhWB.png",
    "revision": null
  }, {
    "url": "assets/index-BxmAh5cd.js",
    "revision": null
  }, {
    "url": "assets/index-8ERzORCf.css",
    "revision": null
  }, {
    "url": "assets/icon-BvU4Tsj3.svg",
    "revision": null
  }, {
    "url": "assets/apple-touch-icon-C9xOZw1x.png",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "acb19476c88dae5c19452ae6a0cf11ff"
  }, {
    "url": "icon.svg",
    "revision": "82b420920b14fee97ef612fd0164f7ad"
  }, {
    "url": "pwa-192x192.png",
    "revision": "7e8d6ee963cfb32b1aa8257cc99bad25"
  }, {
    "url": "pwa-512x512.png",
    "revision": "69b875638a92f280363841c37070ee34"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "d1a061ea9b065a82fe4c06d59e500103"
  }, {
    "url": "manifest.json",
    "revision": "afc8f6df6b1801348801d48136149422"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
