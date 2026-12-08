import { TezosToolkit } from '@taquito/taquito';

import { withApproveApi } from '@blockchain';
import { DEFAULT_VIEW_CALLER } from '@config/config';
import { getContract, getStorageInfo } from '@shared/dapp';
import { getWalletContract } from '@shared/helpers';
import { Standard, TokenIdFa2 } from '@shared/types';
import { BigNumber } from 'bignumber.js';

interface IFarmingStorage {
  deposit_token: {
    token_id: BigNumber;
    token_address: string;
  };
}

export class BlockchainYouvesFarmingApi {
  static async getToken(tezos: TezosToolkit, contractAddress: string): Promise<TokenIdFa2> {
    const storage = await getStorageInfo<IFarmingStorage>(tezos, contractAddress);
    const { token_id, token_address } = storage.deposit_token;

    return {
      type: Standard.Fa2,
      fa2TokenId: token_id.toNumber(),
      contractAddress: token_address
    };
  }

  static async getStakesIds(tezos: TezosToolkit, accountPkh: string, contractAddress: string) {
    const contract = await getContract(tezos, contractAddress);

    return await contract.contractViews.view_owner_stakes(accountPkh).executeView({ viewCaller: DEFAULT_VIEW_CALLER });
  }

  static async getStakeById(tezos: TezosToolkit, accountPkh: string, contractAddress: string, stakeId: BigNumber) {
    const contract = await getContract(tezos, contractAddress);

    return await contract.contractViews.view_stake(stakeId).executeView({ viewCaller: DEFAULT_VIEW_CALLER });
  }

  static async getStakes(contractAddress: string, accountPkh: string, tezos: TezosToolkit) {
    const stakesIds = await this.getStakesIds(tezos, accountPkh, contractAddress);

    return {
      stakes: await Promise.all(
        stakesIds.map(async (stakeId: BigNumber) => ({
          id: stakeId,
          ...(await BlockchainYouvesFarmingApi.getStakeById(tezos, accountPkh, contractAddress, stakeId))
        }))
      )
    };
  }

  static async deposit(
    tezos: TezosToolkit,
    accountPkh: string,
    contractAddress: string,
    stakeId: BigNumber.Value,
    tokenAmount: BigNumber.Value
  ) {
    const contract = await tezos.contract.at(contractAddress);

    const params = contract.methodsObject
      .deposit({ stake_id: new BigNumber(stakeId), token_amount: new BigNumber(tokenAmount) })
      .toTransferParams();

    const token = await this.getToken(tezos, contractAddress);

    return await withApproveApi(tezos, contractAddress, token, accountPkh, tokenAmount, [params]);
  }

  static async makeHarvestMethod(tezos: TezosToolkit, contractAddress: string, stakeId: BigNumber.Value) {
    const contract = await getWalletContract(tezos.wallet, contractAddress);

    return contract.methodsObject.claim(new BigNumber(stakeId));
  }

  static async harvest(tezos: TezosToolkit, contractAddress: string, stakeId: BigNumber.Value) {
    const harvestMethod = await BlockchainYouvesFarmingApi.makeHarvestMethod(tezos, contractAddress, stakeId);

    return await harvestMethod.send();
  }

  static async withdraw(
    tezos: TezosToolkit,
    accountPkh: string,
    contractAddress: string,
    stakeId: BigNumber.Value,
    balance: BigNumber
  ) {
    const contract = await tezos.contract.at(contractAddress);

    const params = contract.methodsObject.withdraw(new BigNumber(stakeId)).toTransferParams();

    const token = await this.getToken(tezos, contractAddress);

    return await withApproveApi(tezos, contractAddress, token, accountPkh, balance, [params]);
  }
}
