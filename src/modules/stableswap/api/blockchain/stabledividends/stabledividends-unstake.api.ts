import { TezosToolkit } from '@taquito/taquito';

import { sendBatch } from '@blockchain';
import { DEFAULT_STABLESWAP_POOL_ID } from '@config/constants';
import { BigNumber } from 'bignumber.js';

export const stableDividendsUnstakeApi = async (
  tezos: TezosToolkit,
  stableswapPoolContractAddress: string,
  amount: BigNumber
) => {
  const stableswapPoolContract = await tezos.wallet.at(stableswapPoolContractAddress);

  const swableswapLiquidityParams = stableswapPoolContract.methodsObject
    .remove({ pool_id: DEFAULT_STABLESWAP_POOL_ID, amount })
    .toTransferParams();

  return await sendBatch(tezos, [swableswapLiquidityParams]);
};
