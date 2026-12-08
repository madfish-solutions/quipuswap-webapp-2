import { MichelsonMap } from '@taquito/taquito';

import { Typed } from '@shared/decorators';
import type { Nullable } from '@shared/types';
import BigNumber from 'bignumber.js';

export class StakerInfoDto {
  @Typed()
  yourDeposit: BigNumber;

  @Typed({ nullable: true, type: MichelsonMap })
  yourReward: Nullable<MichelsonMap<BigNumber, BigNumber>>;
}
