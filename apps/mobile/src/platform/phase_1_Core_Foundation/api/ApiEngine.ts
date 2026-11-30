import { Engine } from '../../engineRegister/Engine';

export class ApiEngine implements Engine {
  readonly name = 'api';

  initialize(): void {
    console.log(
      '[ApiEngine] initialized',
    );
  }

  dispose(): void {
    console.log(
      '[ApiEngine] disposed',
    );
  }
}