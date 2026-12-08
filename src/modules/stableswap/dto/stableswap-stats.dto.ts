import { Typed } from '@shared/decorators';
import { BigNumber } from 'bignumber.js';

import { StableswapStats } from '../types';

export class StableswapStatsDto implements StableswapStats {
  @Typed()
  totalTvlInUsd: BigNumber;
}
