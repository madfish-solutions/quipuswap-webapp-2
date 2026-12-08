import { Token } from '@shared/types';
import { BigNumber } from 'bignumber.js';

export interface LiquidityTokenInfo {
  token: Token;
  atomicTokenTvl: BigNumber;
}
