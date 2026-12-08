import { FoundDex } from '@quipuswap/sdk';

import { Standard, Token } from '@shared/types';
import BigNumber from 'bignumber.js';

const toPairToken = (token: Token) =>
  token.type === Standard.Fa12
    ? { fa12: token.contractAddress }
    : { fa2: { token_address: token.contractAddress, token_id: token.fa2TokenId } };

export const getValidPairParams = (
  dex: FoundDex,
  tokenA: Token,
  tokenB: Token,
  tokenAInput: BigNumber,
  tokenBInput: BigNumber
) => {
  if (tokenA.type !== Standard.Fa12 && tokenA.type !== Standard.Fa2) {
    return null;
  }
  if (tokenB.type !== Standard.Fa12 && tokenB.type !== Standard.Fa2) {
    return null;
  }

  return dex.contract.methodsObject.addPair({
    pair: {
      token_a_type: toPairToken(tokenA),
      token_b_type: toPairToken(tokenB)
    },
    token_a_in: tokenAInput,
    token_b_in: tokenBInput
  });
};
