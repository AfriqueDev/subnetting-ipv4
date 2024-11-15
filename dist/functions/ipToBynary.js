"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ipToBynary = void 0;
const bynari_js_1 = require("./bynari.js");
/**
 *Fonction qui convertir une adresse ip au format decimal en bynaire Example: 192.168.0.0 => 11000000.10101000.00000000.00000001
 * @param masqueDecimal
 * @returns
 */
const ipToBynary = (masqueDecimal) => {
    return masqueDecimal
        .split(".")
        .map((octet) => (0, bynari_js_1.bynari)(Number(octet)))
        .join(".");
};
exports.ipToBynary = ipToBynary;
