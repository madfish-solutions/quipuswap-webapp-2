import { TezosToolkit, WalletParamsWithKind } from '@taquito/taquito';
import { getTradeOpParams, parseTransferParamsToParamsWithKind, Trade } from 'swap-router-sdk';

import { STABLESWAP_REFERRAL } from '@config/config';
import { QUIPUSWAP_REFERRAL_CODE } from '@config/constants';
import { estimateFee } from '@shared/api';
import { BigNumber } from 'bignumber.js';

type TTK = Parameters<typeof getTradeOpParams>[2];

export class NoMediatorsSwapBlockchainApi {
  static async getSwapTransferParams(
    tezos: TezosToolkit,
    accountPkh: string,
    trade: Trade,
    recipientPkh = accountPkh,
    deadlineTimespan?: BigNumber
  ) {
    return await getTradeOpParams(
      trade,
      accountPkh,
      tezos as unknown as TTK,
      STABLESWAP_REFERRAL,
      recipientPkh,
      deadlineTimespan?.toNumber(),
      QUIPUSWAP_REFERRAL_CODE.toNumber()
    );
  }

  static async estimateSwapFee(
    tezos: TezosToolkit,
    accountPkh: string,
    trade: Trade,
    recipientPkh = accountPkh,
    deadlineTimespan?: BigNumber
  ) {
    return await estimateFee(
      tezos,
      accountPkh,
      await NoMediatorsSwapBlockchainApi.getSwapTransferParams(tezos, accountPkh, trade, recipientPkh, deadlineTimespan)
    );
  }

  static async doSwap(
    tezos: TezosToolkit,
    accountPkh: string,
    trade: Trade,
    recipientPkh = accountPkh,
    deadlineTimespan?: BigNumber
  ) {
    const tradeTransferParams = await NoMediatorsSwapBlockchainApi.getSwapTransferParams(
      tezos,
      accountPkh,
      trade,
      recipientPkh,
      deadlineTimespan
    );

    const walletParamsWithKind = tradeTransferParams.map(tradeTransferParam =>
      parseTransferParamsToParamsWithKind(tradeTransferParam)
    );

    return await tezos.wallet.batch(walletParamsWithKind as unknown as WalletParamsWithKind[]).send();
  }
}
