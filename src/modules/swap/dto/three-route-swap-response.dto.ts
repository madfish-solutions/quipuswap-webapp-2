import { Typed } from '@shared/decorators';
import BigNumber from 'bignumber.js';

import { ThreeRouteHopDto } from './three-route-hop.dto';

export class ThreeRouteSwapResponseDto {
  @Typed()
  input: BigNumber;

  @Typed()
  output: BigNumber;

  @Typed({ type: ThreeRouteHopDto, isArray: true, optional: true })
  hops?: ThreeRouteHopDto[];

  @Typed({ type: ThreeRouteHopDto, isArray: true, optional: true })
  xtzHops?: ThreeRouteHopDto[];

  @Typed({ type: ThreeRouteHopDto, isArray: true, optional: true })
  tzbtcHops?: ThreeRouteHopDto[];
}
