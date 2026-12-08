import { Typed } from '@shared/decorators';
import BigNumber from 'bignumber.js';

export class FeeGrowthDto {
  @Typed()
  x: BigNumber;

  @Typed()
  y: BigNumber;
}
