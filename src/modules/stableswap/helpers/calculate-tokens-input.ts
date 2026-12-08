import { multipliedIfPossible, isNull, calculateShares } from '@shared/helpers';
import { Nullable } from '@shared/types';
import BigNumber from 'bignumber.js';

export const calculateTokensInputs = (
  inputAmount: Nullable<BigNumber>,
  inputAmountReserve: BigNumber,
  totalLpSupply: BigNumber,
  outputAmountReserve: BigNumber
) => {
  if (isNull(inputAmount)) {
    return null;
  }

  const shares = calculateShares(inputAmount, inputAmountReserve, totalLpSupply);

  return multipliedIfPossible(shares, outputAmountReserve.dividedBy(totalLpSupply));
};
