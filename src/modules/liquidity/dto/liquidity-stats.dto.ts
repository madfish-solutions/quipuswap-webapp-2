import { Typed } from '@shared/decorators';
import { BigNumber } from 'bignumber.js';

export class LiquidityStatsDto {
  @Typed()
  totalValueLocked: BigNumber;

  @Typed()
  maxApr: BigNumber;

  @Typed()
  poolsCount: BigNumber;
}
