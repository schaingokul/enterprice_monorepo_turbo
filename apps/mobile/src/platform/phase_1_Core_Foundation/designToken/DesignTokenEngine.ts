import { Engine } from '../../engineRegister/Engine';

export class DesignTokenEngine implements Engine {
  readonly name = 'designToken';

  initialize(): void {
    console.log(
      '[DesignTokenEngine] initialized',
    );
  }

  dispose(): void {
    console.log(
      '[DesignTokenEngine] disposed',
    );
  }
}