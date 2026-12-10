import { isNotEmptyArray } from '@shared/helpers';
import { Nullable } from '@shared/types';

import { ThreeRouteHop, ThreeRouteSwapResponse } from '../types';

export const isThreeRouteLiquidityBakingSwap = (
  swap: ThreeRouteSwapResponse
): swap is ThreeRouteSwapResponse & { xtzHops: ThreeRouteHop[]; tzbtcHops: ThreeRouteHop[] } =>
  'xtzHops' in swap && 'tzbtcHops' in swap && Array.isArray(swap.xtzHops) && Array.isArray(swap.tzbtcHops);

export const getThreeRouteSwapHops = (swap: ThreeRouteSwapResponse): ThreeRouteHop[] => {
  if (isThreeRouteLiquidityBakingSwap(swap)) {
    return [...swap.xtzHops, ...swap.tzbtcHops];
  }

  return swap.hops ?? [];
};

export const getThreeRouteSwapDexIds = (swap: ThreeRouteSwapResponse) =>
  getThreeRouteSwapHops(swap).map(({ dexId }) => dexId.toFixed());

export const threeRouteSwapHasHops = (swap: Nullable<ThreeRouteSwapResponse>) =>
  isNotEmptyArray(swap ? getThreeRouteSwapHops(swap) : null);
