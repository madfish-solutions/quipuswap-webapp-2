import { i18n } from '@translation';
import BigNumber from 'bignumber.js';

const MAX_SLIPPAGE = 30;

export const validateSlippage = (slippage: BigNumber) => {
  if (slippage.gt(MAX_SLIPPAGE)) {
    return i18n.t('common|Maximal value is {{max}}', { max: MAX_SLIPPAGE }) || `Maximal value is ${MAX_SLIPPAGE}`;
  }

  return undefined;
};
