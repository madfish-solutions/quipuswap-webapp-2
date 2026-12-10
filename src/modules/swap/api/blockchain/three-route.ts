import { TezosToolkit, WalletParamsWithKind } from '@taquito/taquito';
import { parseTransferParamsToParamsWithKind } from 'swap-router-sdk';

import { getApproveParams } from '@blockchain';
import { THREE_ROUTE_APP_ID } from '@config/config';
import { ZERO_AMOUNT } from '@config/constants';
import { THREE_ROUTE_CONTRACT_ADDRESS, THREE_ROUTE_LIQUIDITY_BAKING_PROXY_CONTRACT_ADDRESS } from '@config/environment';
import { isThreeRouteLiquidityBakingSwap, threeRouteTokenMatches } from '@modules/swap/helpers';
import { ThreeRouteHop, ThreeRouteSwapResponse, ThreeRouteToken } from '@modules/swap/types';
import { estimateFee } from '@shared/api';
import { getContract } from '@shared/dapp/get-storage-info';
import { decreaseByPercentage, toAtomic, isTezosToken } from '@shared/helpers';
import { Token } from '@shared/types';
import { BigNumber } from 'bignumber.js';

const mapToRoute3ExecuteHops = (hops: ThreeRouteHop[]) =>
  Object.fromEntries(
    hops.map(({ dexId, code, tokenInAmount, tradingBalanceAmount, params }, index) => [
      index.toString(),
      {
        dex_id: dexId,
        code,
        amount_from_token_in_reserves: tokenInAmount,
        amount_from_trading_balance: tradingBalanceAmount,
        params: params ?? ''
      }
    ])
  );

export class ThreeRouteBlockchainApi {
  static async getSwapTransferParams(
    tezos: TezosToolkit,
    accountPkh: string,
    receiver: string,
    inputToken: Token,
    outputToken: Token,
    threeRouteTokens: ThreeRouteToken[],
    swap: ThreeRouteSwapResponse,
    slippageTolerance: BigNumber
  ) {
    const [threeRouteInputToken, threeRouteOutputToken] = [inputToken, outputToken].map(token =>
      threeRouteTokens.find(threeRouteToken => threeRouteTokenMatches(threeRouteToken, token))
    );
    const atomicInputAmount = toAtomic(swap.input, inputToken);
    const tezAmount = isTezosToken(inputToken) ? swap.input.toNumber() : ZERO_AMOUNT;
    const minOut = toAtomic(decreaseByPercentage(swap.output, slippageTolerance), outputToken).integerValue(
      BigNumber.ROUND_DOWN
    );
    const contractAddress = isThreeRouteLiquidityBakingSwap(swap)
      ? THREE_ROUTE_LIQUIDITY_BAKING_PROXY_CONTRACT_ADDRESS!
      : THREE_ROUTE_CONTRACT_ADDRESS!;
    const contract = await getContract(tezos, contractAddress);
    const transferParams = isThreeRouteLiquidityBakingSwap(swap)
      ? contract.methodsObject
          .swap({
            token_in_id: threeRouteInputToken!.id,
            token_out_id: threeRouteOutputToken!.id,
            tez_hops: mapToRoute3ExecuteHops(swap.xtzHops),
            tzbtc_hops: mapToRoute3ExecuteHops(swap.tzbtcHops),
            amount_in: atomicInputAmount,
            min_out: minOut,
            receiver,
            app_id: THREE_ROUTE_APP_ID
          })
          .toTransferParams({ amount: tezAmount, mutez: false })
      : contract.methodsObject
          .execute({
            token_in_id: threeRouteInputToken!.id,
            token_out_id: threeRouteOutputToken!.id,
            min_out: minOut,
            receiver,
            hops: mapToRoute3ExecuteHops(swap.hops ?? []),
            app_id: THREE_ROUTE_APP_ID
          })
          .toTransferParams({ amount: tezAmount, mutez: false });

    return getApproveParams(tezos, contractAddress, inputToken, accountPkh, atomicInputAmount, [transferParams]);
  }

  static async estimateSwapFee(
    tezos: TezosToolkit,
    accountPkh: string,
    receiver: string,
    inputToken: Token,
    outputToken: Token,
    threeRouteTokens: ThreeRouteToken[],
    swap: ThreeRouteSwapResponse,
    slippageTolerance: BigNumber
  ) {
    return await estimateFee(
      tezos,
      accountPkh,
      await ThreeRouteBlockchainApi.getSwapTransferParams(
        tezos,
        accountPkh,
        receiver,
        inputToken,
        outputToken,
        threeRouteTokens,
        swap,
        slippageTolerance
      )
    );
  }

  static async doSwap(
    tezos: TezosToolkit,
    accountPkh: string,
    receiver: string,
    inputToken: Token,
    outputToken: Token,
    threeRouteTokens: ThreeRouteToken[],
    swap: ThreeRouteSwapResponse,
    slippageTolerance: BigNumber
  ) {
    const tradeTransferParams = await ThreeRouteBlockchainApi.getSwapTransferParams(
      tezos,
      accountPkh,
      receiver,
      inputToken,
      outputToken,
      threeRouteTokens,
      swap,
      slippageTolerance
    );

    const walletParamsWithKind = tradeTransferParams.map(tradeTransferParam =>
      parseTransferParamsToParamsWithKind(tradeTransferParam)
    );

    return await tezos.wallet.batch(walletParamsWithKind as unknown as WalletParamsWithKind[]).send();
  }
}
