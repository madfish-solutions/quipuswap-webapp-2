import { TezosToolkit } from '@taquito/taquito';

import { FARMING_CONTRACT_ADDRESS } from '@config/environment';
import { BigNumber } from 'bignumber.js';

export const unstakeAssetsApi = async (
  tezos: TezosToolkit,
  accountPkh: string,
  farmingId: string,
  amount: BigNumber
) => {
  const farmingParams = await tezos.wallet.at(FARMING_CONTRACT_ADDRESS);
  const withdrawParams = farmingParams.methodsObject.withdraw({
    fid: new BigNumber(farmingId),
    amt: amount,
    receiver: accountPkh,
    rewards_receiver: accountPkh
  });

  return await withdrawParams.send();
};
