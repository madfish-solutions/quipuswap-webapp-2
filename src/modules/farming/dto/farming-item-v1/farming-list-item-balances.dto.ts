import { Typed } from '@shared/decorators';
import { BigNumber } from 'bignumber.js';

export class FarmingListItemBalancesDto {
  @Typed()
  id: string;

  @Typed({ optional: true })
  contractAddress?: string;

  @Typed({ optional: true })
  depositBalance?: BigNumber;

  @Typed({ optional: true })
  earnBalance?: BigNumber;

  @Typed({ optional: true })
  fullRewardBalance?: BigNumber;

  @Typed({ optional: true })
  error?: string;
}
