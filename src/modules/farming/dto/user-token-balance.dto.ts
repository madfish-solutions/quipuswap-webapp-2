import { Typed } from '@shared/decorators';
import { TokenDto } from '@shared/dto';
import type { Nullable } from '@shared/types';
import BigNumber from 'bignumber.js';

export class UserTokenBalanceDto {
  @Typed({ type: BigNumber, nullable: true })
  balance: Nullable<BigNumber>;

  @Typed({ type: TokenDto, optional: true })
  token?: TokenDto;
}
