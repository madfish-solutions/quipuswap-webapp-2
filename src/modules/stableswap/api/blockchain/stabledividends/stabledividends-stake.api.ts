import { TezosToolkit } from '@taquito/taquito';

import { withApproveApi } from '@blockchain';
import { DEFAULT_STABLESWAP_POOL_ID } from '@config/constants';
import { QUIPU_TOKEN } from '@config/tokens';
import { BigNumber } from 'bignumber.js';

export const stableDividendsStakeApi = async (
  tezos: TezosToolkit,
  stableswapPoolContractAddress: string,
  amount: BigNumber,
  accountPkh: string
) => {
  const stableswapPoolContract = await tezos.wallet.at(stableswapPoolContractAddress);

  const swableswapLiquidityParams = stableswapPoolContract.methodsObject
    .add({ pool_id: DEFAULT_STABLESWAP_POOL_ID, amount })
    .toTransferParams();

  return await withApproveApi(tezos, stableswapPoolContractAddress, QUIPU_TOKEN, accountPkh, amount, [
    swableswapLiquidityParams
  ]);
};
