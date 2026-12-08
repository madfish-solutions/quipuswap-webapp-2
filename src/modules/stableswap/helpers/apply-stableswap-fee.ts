import { PERCENTAGE_100 } from '@config/constants';
import { BigNumber } from 'bignumber.js';

export const applyStableswapFee = (value: BigNumber, fees: Array<BigNumber>) => {
  const totalFee = BigNumber.sum(...fees);

  return value.multipliedBy(PERCENTAGE_100.minus(totalFee)).dividedBy(PERCENTAGE_100);
};
