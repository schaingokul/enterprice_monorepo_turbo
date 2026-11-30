import { Engine } from '../../engineRegister/Engine';


export class ResponsiveEngine
  implements Engine
{
  readonly name = 'responsive';

  initialize(): void {
    
    console.log(
      '[ResponsiveEngine] initialized',
    );
  }

  dispose(): void {
    console.log(
      '[ResponsiveEngine] disposed',
    );
  }
}