import { FarmingItemV2YouvesModel } from '@modules/farming/models';
import { Nullable } from '@shared/types';
import BigNumber from 'bignumber.js';

export interface YouvesFarmingItemWithBalances extends FarmingItemV2YouvesModel {
  depositBalance: Nullable<BigNumber>;
  earnBalance: Nullable<BigNumber>;
}
