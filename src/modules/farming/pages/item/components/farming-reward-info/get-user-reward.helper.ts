import { isExist, getPercentageFromNumber } from '@shared/helpers';
import { Optional } from '@shared/types';
import { BigNumber } from 'bignumber.js';

export const getUserReward = (rewardInAtomic: Optional<BigNumber>, fee: Optional<BigNumber>) => {
  if (!isExist(rewardInAtomic) || !isExist(fee)) {
    return null;
  }

  return rewardInAtomic.minus(getPercentageFromNumber(rewardInAtomic, fee));
};
