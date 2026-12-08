import { Nullable, Token } from '@shared/types';
import BigNumber from 'bignumber.js';

export interface PairInfo {
  id: Nullable<BigNumber>;
  tokenA: Token;
  tokenB: Token;
  totalSupply: BigNumber;
  tokenAPool: BigNumber;
  tokenBPool: BigNumber;
}
