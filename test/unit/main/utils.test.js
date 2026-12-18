describe('printerReady', () => {
  const originalTransfer =
    HTMLCanvasElement.prototype.transferControlToOffscreen;
  const originalServiceWorker = Object.getOwnPropertyDescriptor(
    navigator,
    'serviceWorker',
  );

  /**
   * Loads a fresh copy of the module, as `printerReady` is created on import.
   * @return {Promise<boolean>}
   */
  function loadPrinterReady() {
    let printerReady;
    jest.isolateModules(() => {
      ({ printerReady } = require('../../../src/main/utils.js'));
    });
    return printerReady;
  }

  /**
   * @param {Object|undefined} serviceWorker
   */
  function setServiceWorker(serviceWorker) {
    Object.defineProperty(navigator, 'serviceWorker', {
      value: serviceWorker,
      configurable: true,
    });
  }

  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
    HTMLCanvasElement.prototype.transferControlToOffscreen = () => {};
  });

  afterEach(() => {
    HTMLCanvasElement.prototype.transferControlToOffscreen = originalTransfer;
    if (originalServiceWorker) {
      Object.defineProperty(navigator, 'serviceWorker', originalServiceWorker);
    } else {
      delete navigator.serviceWorker;
    }
    jest.restoreAllMocks();
  });

  it('resolves to true if the service worker is registered and controls the page', async () => {
    setServiceWorker({
      register: () => Promise.resolve({}),
      controller: {},
    });
    await expect(loadPrinterReady()).resolves.toBe(true);
  });

  it('resolves to false if service workers are not available (insecure context)', async () => {
    setServiceWorker(undefined);
    await expect(loadPrinterReady()).resolves.toBe(false);
  });

  it('resolves to false if registering the service worker throws', async () => {
    setServiceWorker({
      register: () => {
        throw new Error('SecurityError');
      },
    });
    await expect(loadPrinterReady()).resolves.toBe(false);
  });

  it('resolves to false if the service worker is not found', async () => {
    setServiceWorker({
      register: () => Promise.reject(new Error('not found')),
    });
    await expect(loadPrinterReady()).resolves.toBe(false);
    expect(console.log).toHaveBeenCalledWith(
      expect.stringContaining('Service worker was not found'),
    );
  });
});
