//error
import { ipToBynary } from './ipToBynary.js'
import { isMasque } from './isMasque.js';
export const masqueDecimalToCidr = (masqueDecimal: string):number | boolean => {
    if((isMasque(masqueDecimal))){
      return (ipToBynary(masqueDecimal) as string).replace(/[\.0]/g, "").length;
    }
    else return false
  };