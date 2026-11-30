
import type {
  Platform,
  ProviderType,
} from '../types';

/**
 * Minimal browser storage interface.
 */
interface BrowserStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/**
 * Minimal IndexedDB interface.
 */
interface IndexedDBLike {
  open(name: string, version?: number): unknown;
}

/**
 * Runtime global properties used by the SDK.
 *
 * Avoids requiring browser DOM types in React Native.
 */
interface RuntimeGlobal {
  readonly navigator?: {
    readonly product?: string;
  };

  readonly window?: unknown;
  readonly document?: unknown;

  readonly localStorage?: BrowserStorage;
  readonly sessionStorage?: BrowserStorage;

  readonly indexedDB?: IndexedDBLike;
}

/**
 * Platform utility helper.
 */
export class PlatformUtil {
  /**
   * Get global runtime object.
   */
  private static getGlobal(): RuntimeGlobal {
    return globalThis as unknown as RuntimeGlobal;
  }

  /**
   * Detect React Native runtime.
   */
  static isReactNative(): boolean {
    return (
      this.getGlobal().navigator?.product === 'ReactNative'
    );
  }

  /**
   * Detect browser runtime.
   */
  static isBrowser(): boolean {
    const globalObject = this.getGlobal();

    return (
      typeof globalObject.window !== 'undefined' &&
      typeof globalObject.document !== 'undefined'
    );
  }

  /**
   * Detect current runtime platform.
   */
  static getPlatform(): Platform | undefined {
    if (this.isReactNative()) {
      return 'mobile';
    }

    if (this.isBrowser()) {
      return 'web';
    }

    return undefined;
  }

  /**
   * Check mobile platform.
   */
  static isMobile(): boolean {
    return this.getPlatform() === 'mobile';
  }

  /**
   * Check web platform.
   */
  static isWeb(): boolean {
    return this.getPlatform() === 'web';
  }

  /**
   * Check localStorage availability.
   */
  static hasLocalStorage(): boolean {
    try {
      const storage = this.getGlobal().localStorage;

      return (
        typeof storage?.getItem === 'function' &&
        typeof storage?.setItem === 'function' &&
        typeof storage?.removeItem === 'function'
      );
    } catch {
      return false;
    }
  }

  /**
   * Check sessionStorage availability.
   */
  static hasSessionStorage(): boolean {
    try {
      const storage = this.getGlobal().sessionStorage;

      return (
        typeof storage?.getItem === 'function' &&
        typeof storage?.setItem === 'function' &&
        typeof storage?.removeItem === 'function'
      );
    } catch {
      return false;
    }
  }

  /**
   * Check browser storage availability.
   */
  static hasBrowserStorage(): boolean {
    return (
      this.hasLocalStorage() ||
      this.hasSessionStorage()
    );
  }

  /**
   * Check IndexedDB support.
   */
  static hasIndexedDB(): boolean {
    try {
      return (
        typeof this.getGlobal().indexedDB?.open === 'function'
      );
    } catch {
      return false;
    }
  }

  /**
   * Check whether provider is compatible with runtime.
   */
  static supports(provider: ProviderType): boolean {
    switch (provider) {
      case 'mmkv':
      case 'async-storage':
      case 'secure-storage':
      case 'sqlite':
        return this.isMobile();

      case 'local-storage':
        return this.isWeb() && this.hasLocalStorage();

      case 'session-storage':
        return this.isWeb() && this.hasSessionStorage();

      case 'indexed-db':
        return this.isWeb() && this.hasIndexedDB();

      default:
        return false;
    }
  }

  /**
   * Get platform name.
   */
  static name(): Platform | undefined {
    return this.getPlatform();
  }
}
