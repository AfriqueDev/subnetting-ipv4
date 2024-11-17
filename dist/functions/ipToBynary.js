"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ipToBynary = void 0;
const bynari_js_1 = require("./bynari.js");
const isIpv4_js_1 = require("./isIpv4.js");
/**
 *Fonction qui convertir une adresse ip au format decimal en bynaire Example: 192.168.0.0 => 11000000.10101000.00000000.00000001
 * @param masqueDecimal
 * @returns
 */
const ipToBynary = (masqueDecimal) => {
    // const REGEX =   /^(([0-9]|[1-9][0-9])|([1][0-9]{2})|([2][0-5]{2})|([2][1][0-9])|([20][0-9]))$/;
    if ((0, isIpv4_js_1.isIpv4)(masqueDecimal)) {
        return masqueDecimal
            .split(".")
            .map((octet) => (0, bynari_js_1.bynari)(Number(octet)))
            .join(".");
    }
    else
        return false;
};
exports.ipToBynary = ipToBynary;
