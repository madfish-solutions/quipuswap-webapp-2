import { TezosToolkit } from '@taquito/taquito';

import { sendBatch } from '@blockchain';
import { DEFAULT_STABLESWAP_POOL_ID, ZERO_AMOUNT } from '@config/constants';
import { toArray } from '@shared/helpers';
import { BigNumber } from 'bignumber.js';

export const stableDividendsHarvestApi = async (
  tezos: TezosToolkit,
  stableswapPoolContractAddresses: Array<string> | string
) => {
  const stableswapPoolContracts = await Promise.all(
    toArray(stableswapPoolContractAddresses).map(async contractAddress => tezos.wallet.at(contractAddress))
  );

  const swableswapLiquidityParams = stableswapPoolContracts.map(contract =>
    contract.methodsObject
      .add({ pool_id: DEFAULT_STABLESWAP_POOL_ID, amount: new BigNumber(ZERO_AMOUNT) })
      .toTransferParams()
  );

  return await sendBatch(tezos, swableswapLiquidityParams);
};
