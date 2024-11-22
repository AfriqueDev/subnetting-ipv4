import { bynari } from "./bynari.js";
import { isIpv4 } from "./isIpv4.js";

/**
 *Fonction qui convertir une adresse ip au format decimal en bynaire Example: 192.168.0.0 => 11000000.10101000.00000000.00000001
 * @param masqueDecimal
 * @returns
 */
export const ipToBynary = (masqueDecimal: string): string | boolean=> {
  // const REGEX =   /^(([0-9]|[1-9][0-9])|([1][0-9]{2})|([2][0-5]{2})|([2][1][0-9])|([20][0-9]))$/;
     if(isIpv4(masqueDecimal)){
       return masqueDecimal
         .split(".")
         .map((octet) => bynari(Number(octet)))
         .join(".");
     }
       else return false
};

