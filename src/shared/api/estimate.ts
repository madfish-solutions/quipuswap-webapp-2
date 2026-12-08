import { ParamsWithKind, TezosToolkit, TransferParams } from '@taquito/taquito';
import { parseTransferParamsToParamsWithKind } from 'swap-router-sdk';

import { ZERO_AMOUNT_BN } from '@config/constants';
import BigNumber from 'bignumber.js';

export const estimateFee = async (tezos: TezosToolkit, accountPkh: string, transferParams: TransferParams[]) => {
  const estimations = await tezos.estimate.batch(
    transferParams.map(params => ({
      ...parseTransferParamsToParamsWithKind(params),
      source: accountPkh
    })) as unknown as ParamsWithKind[]
  );

  return estimations.reduce<BigNumber>(
    (
      acc,
      {
        storageLimit,
        suggestedFeeMutez,
        // @ts-ignore
        minimalFeePerStorageByteMutez
      }
    ) => acc.plus(suggestedFeeMutez).plus(storageLimit * minimalFeePerStorageByteMutez),
    ZERO_AMOUNT_BN
  );
};
