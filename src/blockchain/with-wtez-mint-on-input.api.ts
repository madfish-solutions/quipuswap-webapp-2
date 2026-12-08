import { TezosToolkit, TransferParams } from '@taquito/taquito';

import { WTEZ_TOKEN } from '@config/tokens';
import { getContract } from '@shared/dapp';
import BigNumber from 'bignumber.js';

import { sendBatch } from './send-batch';

export const getWithWtezMintOnInputParams = async (
  tezos: TezosToolkit,
  mutezAmount: BigNumber,
  accountPkh: string,
  operationParams: TransferParams[]
) => {
  if (mutezAmount.isZero()) {
    return operationParams;
  }

  const wTezContract = await getContract(tezos, WTEZ_TOKEN.contractAddress);

  return [
    wTezContract.methodsObject.mint(accountPkh).toTransferParams({ amount: mutezAmount.toNumber(), mutez: true })
  ].concat(operationParams);
};

export const withWtezMintOnInput = async (
  tezos: TezosToolkit,
  mutezAmount: BigNumber,
  accountPkh: string,
  operationParams: TransferParams[]
) => await sendBatch(tezos, await getWithWtezMintOnInputParams(tezos, mutezAmount, accountPkh, operationParams));
