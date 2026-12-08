import { PoolType } from '@modules/liquidity/interfaces';
import { getTokenSlug, isDefined } from '@shared/helpers';
import { Nullable } from '@shared/types';
import BigNumber from 'bignumber.js';

import { StableswapItemModel } from '../models';
import { StableswapTokensInfo } from '../types';

const sumFinite = (values: Array<BigNumber | null | undefined>) =>
  BigNumber.sum(...values.filter((value): value is BigNumber => isDefined(value) && value.isFinite()));

export const getStableswapLiquidityLogData = (
  tokensInfo: StableswapTokensInfo[],
  inputAmounts: Array<Nullable<BigNumber>>,
  shares: BigNumber,
  liquiditySlippage: BigNumber,
  item: StableswapItemModel
) => {
  const [token1Info, token2Info, token3Info, token4Info] = tokensInfo;

  return {
    asset1: getTokenSlug(token1Info.token),
    asset2: getTokenSlug(token2Info.token),
    asset3: token3Info && getTokenSlug(token3Info.token),
    asset4: token4Info && getTokenSlug(token4Info.token),
    liquidityUsd: sumFinite(
      inputAmounts.map((inputAmount, index) => inputAmount?.times(tokensInfo[index].exchangeRate))
    ),
    liquidityLp: shares.toNumber(),
    slippage: liquiditySlippage.toNumber(),
    tvlUsd: sumFinite(
      tokensInfo.map(({ reservesInUsd, reserves, exchangeRate }) => reservesInUsd ?? reserves?.times(exchangeRate))
    ).toNumber(),
    totalLpSupply: item.totalLpSupply.toNumber(),
    poolType: PoolType.STABLESWAP
  };
};
