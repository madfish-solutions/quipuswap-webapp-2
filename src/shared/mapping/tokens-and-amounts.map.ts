import { saveBigNumber } from '@shared/helpers';
import { Nullable, Token } from '@shared/types';
import BigNumber from 'bignumber.js';

export const tokensAndAmountsMapper = (tokens: Array<Token>, amounts: Array<Nullable<BigNumber>>) =>
  tokens.map((token, index) => ({ token, amount: saveBigNumber(amounts[index], new BigNumber('0')) }));
