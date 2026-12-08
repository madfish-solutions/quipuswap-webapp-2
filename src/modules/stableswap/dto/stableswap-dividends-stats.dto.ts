import { Typed } from '@shared/decorators';
import BigNumber from 'bignumber.js';

export class StableswapDividendsStatsDto {
  @Typed()
  totalTvlInUsd: BigNumber;
}
