import { isNull } from '@shared/helpers';
import { Nullable } from '@shared/types';
import BigNumber from 'bignumber.js';

export const calculateShares = (
  inputAmount: Nullable<BigNumber>,
  reserve: BigNumber,
  totalLpSupply: BigNumber
): Nullable<BigNumber> => (isNull(inputAmount) ? null : inputAmount.multipliedBy(totalLpSupply).dividedBy(reserve));
