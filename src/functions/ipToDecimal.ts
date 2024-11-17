import { decimal } from "./decimal.js";

/**
 *Fonctin qui convertir une adresse ip au format binaire en decimal Example: 11000000.10101000.00000000.00000001 => 192.168.0.1
 * @param masqueBynary
 * @returns
 */
export const ipToDecimal = (masqueBynary: string): string | boolean=> {
   const REGEX = /^((0|1){8}[\.]){2}(0|1){8}[\.](0|1){8}$/
   if(REGEX.test(masqueBynary)){
     return masqueBynary
       .split(".")
       .map((octet) => decimal(octet))
       .join(".");
   }else return false 
};