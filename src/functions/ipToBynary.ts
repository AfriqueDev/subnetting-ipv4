import { bynari } from "./bynari.js";

/**
 *Fonction qui convertir une adresse ip au format decimal en bynaire Example: 192.168.0.0 => 11000000.10101000.00000000.00000001
 * @param masqueDecimal
 * @returns
 */
export const ipToBynary = (masqueDecimal: string): string => {
  return masqueDecimal
    .split(".")
    .map((octet) => bynari(Number(octet)))
    .join(".");
};