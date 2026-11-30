import { Navigator } from '../models';

export interface NavigatorRegistry {
  register(navigator: Navigator): void;

  registerMany(
    navigators: Navigator[],
  ): void;

  get(
    name: string,
  ): Navigator | undefined;

  has(name: string): boolean;

  unregister(name: string): void;

  clear(): void;

  getAll(): Navigator[];
}

export class DefaultNavigatorRegistry
  implements NavigatorRegistry
{
  private readonly navigators =
    new Map<string, Navigator>();

  // register(
  //   navigator: Navigator,
  // ): void {

    
  //   if (this.navigators.has(navigator.name)) {
  //     throw new Error(
  //       `Navigator already registered: ${navigator.name}`,
  //     );
  //   }

  //   this.navigators.set(
  //     navigator.name,
  //     navigator,
  //   );
  // }

  register(
    navigator: Navigator,
  ): void {

    const existing =
      this.navigators.get(navigator.name);

    if (existing) {

      console.log(
        `[NavigatorRegistry] Updating navigator: ${navigator.name}`,
      );

      this.navigators.set(
        navigator.name,
        navigator,
      );

      return;
    }

    this.navigators.set(
      navigator.name,
      navigator,
    );

    console.log(
      `[NavigatorRegistry] Registered navigator: ${navigator.name}`,
    );
  }

  registerMany(
    navigators: Navigator[],
  ): void {
    navigators.forEach(navigator =>
      this.register(navigator),
    );
  }

  get(
    name: string,
  ): Navigator | undefined {
    return this.navigators.get(name);
  }

  has(name: string): boolean {
    return this.navigators.has(name);
  }

  unregister(name: string): void {
    this.navigators.delete(name);
  }

  clear(): void {
    this.navigators.clear();
  }

  getAll(): Navigator[] {
    return Array.from(
      this.navigators.values(),
    );
  }
}