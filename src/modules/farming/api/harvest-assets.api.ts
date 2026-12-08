import { TezosToolkit } from '@taquito/taquito';

import { FARMING_CONTRACT_ADDRESS } from '@config/environment';
import { BigNumber } from 'bignumber.js';

export const harvestAssetsApi = async (tezos: TezosToolkit, farmingId: string, rewardsReceiver: string) => {
  const farmingContract = await tezos.wallet.at(FARMING_CONTRACT_ADDRESS);
  const harvestParams = farmingContract.methodsObject.harvest({
    fid: new BigNumber(farmingId),
    rewards_receiver: rewardsReceiver
  });

  return await harvestParams.send();
};
