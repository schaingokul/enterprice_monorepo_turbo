import { Engine } from './Engine';

export class EngineRegister {
  private readonly engines = new Map<
    string,
    Engine
  >();

  
  register(engine: Engine): void {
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
    for (
      const engine of this.engines.values()
    ) {
      await engine.initialize?.();
    }
  }

  async dispose(): Promise<void> {
    const engines = Array.from(
      this.engines.values(),
    ).reverse();

    for (const engine of engines) {
      await engine.dispose?.();
    }
  }
}