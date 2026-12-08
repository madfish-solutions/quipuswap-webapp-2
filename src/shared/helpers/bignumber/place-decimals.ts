import { Token } from '@shared/types';
import BigNumber from 'bignumber.js';

export const placeDecimals = (
  amount: BigNumber,
  decimalsOrToken: number | Token,
  roundingMode: BigNumber.RoundingMode = BigNumber.ROUND_DOWN
) => {
  const decimals = typeof decimalsOrToken === 'number' ? decimalsOrToken : decimalsOrToken.metadata.decimals;

  return amount.decimalPlaces(decimals, roundingMode);
};
