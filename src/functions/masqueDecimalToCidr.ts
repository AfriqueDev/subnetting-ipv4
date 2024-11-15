//error
import { ipToBynary } from './ipToBynary.js'
export const masqueDecimalToCidr = (masqueDecimal: string) => {
    return ipToBynary(masqueDecimal).replace(/[\.0]/g, "").length;
  };