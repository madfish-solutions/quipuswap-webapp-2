import { toAtomic } from '@shared/helpers';
import { Token } from '@shared/types';
import { BigNumber } from 'bignumber.js';

export const getTokensAndAmounts = (values: Array<BigNumber>, tokens: Array<Token>) => {
  return Object.values(values)
    .filter(Number)
    .map((amount, index) => ({
      token: tokens[index],
      amount: toAtomic(amount, tokens[index].metadata.decimals)
    }));
};
