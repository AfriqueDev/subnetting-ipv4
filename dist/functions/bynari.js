"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bynari = void 0;
/**
 * Convertir un octet d'une adresse ip en binaire.Example 192 => 11000000
 * @param octet
 * @returns
 */
const bynari = (octet) => octet.toString(2).padStart(8, "0");
exports.bynari = bynari;
