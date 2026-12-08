import { TezosToolkit } from '@taquito/taquito';

import { SECONDS_IN_MINUTE } from '@config/constants';
import { getBlockchainTimestamp } from '@shared/helpers';
import { BigNumber } from 'bignumber.js';

export const getTransactionDeadline = async (tezos: TezosToolkit, transactionDuration: BigNumber) => {
  const blockchainDeadlineTimestamp = await getBlockchainTimestamp(
    tezos,
    transactionDuration.multipliedBy(SECONDS_IN_MINUTE).toNumber()
  );

  return blockchainDeadlineTimestamp.toString();
};
