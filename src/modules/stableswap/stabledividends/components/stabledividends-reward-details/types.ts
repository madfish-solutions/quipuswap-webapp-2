import { Token } from '@shared/types';
import { BigNumber } from 'bignumber.js';

export interface StableDividendsRewardDetailsParams {
  token: Token;
  claimable: { amount: BigNumber; dollarEquivalent: BigNumber };
}

export interface StableDividendsRewardProps {
  rawData: Array<StableDividendsRewardDetailsParams>;
}
