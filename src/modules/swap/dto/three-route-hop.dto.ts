import { Typed } from '@shared/decorators';
import BigNumber from 'bignumber.js';

export class ThreeRouteHopDto {
  @Typed()
  dex: BigNumber;

  @Typed()
  forward: boolean;
}
