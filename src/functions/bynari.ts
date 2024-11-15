/**
 * Convertir un octet d'une adresse ip en binaire.Example 192 => 11000000
 * @param octet
 * @returns
 */
export const bynari = (octet: number): string => octet.toString(2).padStart(8, "0");