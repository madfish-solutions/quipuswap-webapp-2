import { ThreeRouteHopModel } from './three-route-hop.model';
import { ThreeRouteSwapResponseDto } from '../dto';

export class ThreeRouteSwapResponseModel extends ThreeRouteSwapResponseDto {
  hops?: ThreeRouteHopModel[];
  xtzHops?: ThreeRouteHopModel[];
  tzbtcHops?: ThreeRouteHopModel[];

  constructor(dto: ThreeRouteSwapResponseDto) {
    super();

    for (const key in dto) {
      //@ts-ignore
      this[key] = dto[key as keyof ThreeRouteSwapResponseDto];
    }

    if (dto.hops) {
      this.hops = dto.hops.map(hop => new ThreeRouteHopModel(hop));
    }

    if (dto.xtzHops) {
      this.xtzHops = dto.xtzHops.map(hop => new ThreeRouteHopModel(hop));
    }

    if (dto.tzbtcHops) {
      this.tzbtcHops = dto.tzbtcHops.map(hop => new ThreeRouteHopModel(hop));
    }
  }
}
