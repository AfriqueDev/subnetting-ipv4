"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isCidr = void 0;
/**
 * Prend un masque au format cidr => /25(/n<=32) et retourne un boolean
 * @param masque
 * @returns
 */
const isCidr = (cidr) => {
    if (/^[\/](((1|2)?[0-9])|10|(3[0-2]))$/.test(cidr))
        return true;
    else
        return false;
};
exports.isCidr = isCidr;
