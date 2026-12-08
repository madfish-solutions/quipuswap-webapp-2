import { TezosToolkit } from '@taquito/taquito';

import { withApproveApi } from '@blockchain';
import { FARMING_REFERRER_CONTRACT } from '@config/config';
import { FARMING_CONTRACT_ADDRESS } from '@config/environment';
import { Token } from '@shared/types';
import { BigNumber } from 'bignumber.js';

export const stakeTokenApi = async (
  tezos: TezosToolkit,
  token: Token,
  accountPkh: string,
  farmingId: string,
  amount: BigNumber,
  bakerAddress: string
) => {
  const farmingContract = await tezos.wallet.at(FARMING_CONTRACT_ADDRESS);
  const farmingParams = farmingContract.methodsObject
    .deposit({
      fid: new BigNumber(farmingId),
      amt: amount,
      referrer: FARMING_REFERRER_CONTRACT,
      rewards_receiver: accountPkh,
      candidate: bakerAddress
    })
    .toTransferParams();

  return await withApproveApi(tezos, FARMING_CONTRACT_ADDRESS, token, accountPkh, amount, [farmingParams]);
};
