export function hasOffscreenCanvasSupport() {
  return !!HTMLCanvasElement.prototype.transferControlToOffscreen;
}

/**
 * Will automatically download the image data as an image file.
 * @param {Blob} imageBlob
 * @param {string} filename
 */
export function downloadBlob(imageBlob, filename) {
  const anchor = document.createElement('a');
  const objectUrl = URL.createObjectURL(imageBlob);
  anchor.setAttribute('download', filename);
  anchor.setAttribute('href', objectUrl);
  anchor.click();
}

/**
 * Resolves to a boolean (true/false) on subscription
 * True means a worker is used for print jobs
 * @type {Promise<boolean>}
 */
export const printerReady = new Promise((resolve) => {
  // service workers are only available in secure contexts (HTTPS or localhost)
  if (hasOffscreenCanvasSupport() && navigator.serviceWorker) {
    let registration;
    try {
      registration = navigator.serviceWorker.register('inkmap-worker.js');
    } catch (e) {
      console.log('[inkmap] Service worker could not be registered.', e);
      resolve(false);
      return;
    }
    registration.then(
      () => {
        // this will wait for the current window to be claimed by the worker
        setTimeout(() => {
          // a worker still may not be available, i.e. after a force refresh
          // use the library on the main thread in this case
          if (!navigator.serviceWorker.controller) resolve(false);
          resolve(true);
        }, 100);
      },
      () => {
        console.log(
          '[inkmap] Service worker was not found. See https://github.com/camptocamp/inkmap for using multi-threading',
        );
        resolve(false);
      },
    );
  } else {
    resolve(false);
  }
});

printerReady.then((useWorker) =>
  console.log(
    `[inkmap] Ready, ${useWorker ? 'using worker' : 'using main thread'}`,
  ),
);
