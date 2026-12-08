import { FoundDex } from '@quipuswap/sdk';
import { TezosToolkit } from '@taquito/taquito';

import { withApproveApiForManyTokens } from '@blockchain';
import { Token } from '@shared/types';
import BigNumber from 'bignumber.js';

export const addLiquidityTez = async (
  tezos: TezosToolkit,
  dex: FoundDex,
  token: Token,
  tezValue: BigNumber,
  tokenValue: BigNumber
) => {
  return await withApproveApiForManyTokens(
    tezos,
    dex.contract.address,
    [{ token, amount: tokenValue }],
    await tezos.wallet.pkh(),
    [
      dex.contract.methodsObject
        .investLiquidity(tokenValue)
        .toTransferParams({ mutez: true, amount: tezValue.toNumber() })
    ]
  );
};
