import { Engine } from './Engine';

export class EngineRegister {
  private readonly engines = new Map<string, Engine>();

  private readonly initializedEngines = new Set<string>();

  private initializationPromise: Promise<void> | null = null;
  
  register(engine: Engine): void {

    if (!engine) {
      throw new Error(
        '[EngineRegister] Engine is required.',
      );
    }

    if (
      typeof engine.name !== 'string' ||
      engine.name.trim().length === 0
    ) {
      throw new Error(
        '[EngineRegister] Engine must have a valid name.',
      );
    }

    if (this.engines.has(engine.name)) {
      throw new Error(
        `Engine already registered: ${engine.name}`,
      );
    }

    this.engines.set(
      engine.name,
      engine,
    );
  }

  unregister(name: string): void {
    if (this.initializedEngines.has(name)) {
      throw new Error(
        `Cannot unregister an initialized engine: ${name}`,
      );
    }
    this.engines.delete(name);
  }

  has(name: string): boolean {
    return this.engines.has(name);
  }

  get<T extends Engine>(
    name: string,
  ): T {
    const engine = this.engines.get(name);

    if (!engine) {
      throw new Error(
        `Engine not registered: ${name}`,
      );
    }

    return engine as T;
  }

  getAll(): readonly Engine[] {
    return Array.from(
      this.engines.values(),
    );
  }

  async initialize(): Promise<void> {
     if (this.initializationPromise) {
      return this.initializationPromise;
    }

    this.initializationPromise = this.initializeEngines();

    try {
      await this.initializationPromise;
    } catch (error) {
      this.initializationPromise = null;
      throw error;
    }
  }

  private async initializeEngines(): Promise<void> {
    const initializedDuringThisRun: Engine[] = [];

    try {
      for (const engine of this.engines.values()) {
        if (this.initializedEngines.has(engine.name)) {
          continue;
        }

        await engine.initialize?.();

        this.initializedEngines.add(engine.name);

        initializedDuringThisRun.push(engine);
      }
    } catch (error) {
      // Dispose successfully initialized engines
      // in reverse order.

      for (
        const engine of initializedDuringThisRun.reverse()
      ) {
        try {
          await engine.dispose?.();
        } catch (disposeError) {
          console.error(
            `[EngineRegister] Rollback disposal failed for "${engine.name}"`,
            disposeError,
          );
        } finally {
          this.initializedEngines.delete(engine.name);
        }
      }

      throw error;
    }
  }

  async dispose(): Promise<void> {
  const engines = Array.from(
    this.engines.values(),
  ).reverse();

  const disposalErrors: unknown[] = [];

  for (const engine of engines) {
    if (!this.initializedEngines.has(engine.name)) {
      continue;
    }

    try {
      await engine.dispose?.();
    } catch (error) {
      disposalErrors.push(error);

      console.error(
        `[EngineRegister] Failed to dispose engine "${engine.name}"`,
        error,
      );
    } finally {
      this.initializedEngines.delete(engine.name);
    }
  }

  this.initializationPromise = null;

  if (disposalErrors.length > 0) {
    const error = new Error(
      `[EngineRegister] ${disposalErrors.length} engine(s) failed during disposal.`,
    );

    (error as Error & { cause?: unknown }).cause =
      disposalErrors[0];

    throw error;
  }
}
}