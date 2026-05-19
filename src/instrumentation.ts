export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Polyfill for Node 22+ experimental localStorage that throws errors
    // when methods are accessed without --localstorage-file
    const localStorageDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "localStorage",
    );

    if (typeof localStorageDescriptor?.get === "function") {
      const noopStorage: Storage = {
        getItem: () => null,
        setItem: () => undefined,
        removeItem: () => undefined,
        clear: () => undefined,
        key: () => null,
        length: 0,
      };

      Object.defineProperty(globalThis, "localStorage", {
        value: noopStorage,
        writable: true,
        configurable: true,
        enumerable: true,
      });
    } else if (typeof globalThis.localStorage !== "undefined") {
      Object.defineProperty(globalThis, "localStorage", {
        value: {
          getItem: () => null,
          setItem: () => undefined,
          removeItem: () => undefined,
          clear: () => undefined,
          key: () => null,
          length: 0,
        } satisfies Storage,
        writable: true,
        configurable: true,
        enumerable: true,
      });
    }
  }
}
