import { DEFAULT_VIEW_CALLER } from '@config/config';
import { TaquitoContract } from '@shared/dapp';

export const getLiquidityBakerRewardsApi = async (bucketContract: TaquitoContract, accountPkh: string) => {
  return await bucketContract.contractViews
    .get_user_reward(accountPkh)
    .executeView({ viewCaller: DEFAULT_VIEW_CALLER });
};
