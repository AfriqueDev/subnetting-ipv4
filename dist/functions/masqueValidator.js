"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.check = exports.isMasque = void 0;
const isMasque = (masque) => {
    let test = false;
    if (!(0, exports.check)(masque))
        return false;
    const tabmasque = masque.split(".").map((octet) => Number(octet));
    const [octet1, octet2, octet3, octet4] = tabmasque;
    if (octet1 != 255 && tabmasque.splice(1).every((octet) => octet == 0))
        test = true;
    else if ((octet2 != 255 &&
        octet1 == 255 &&
        tabmasque.slice(0, 2).every((octet) => octet == 0)) ||
        (tabmasque.slice(0, 2).every((octet) => octet == 255) &&
            tabmasque.slice(0, 2).every((octet) => octet == 0)) ||
        (tabmasque.slice(0, 2).every((octet) => octet == 255) &&
            octet3 != 255 &&
            octet4 == 0))
        test = true;
    else if ((octet3 != 255 &&
        tabmasque.slice(0, 2).every((octect) => octect == 255) &&
        octet4 == 0) ||
        (tabmasque.slice(0, 3).every((o) => o == 255) && octet4 != 255))
        test = true;
    return test;
};
exports.isMasque = isMasque;
const check = (masque) => {
    const MASQUE = [0, 128, 192, 224, 240, 248, 252, 254, 255];
    const tabOctet = masque
        .split(".")
        .filter((o) => o != "")
        .map((o) => Number(o));
    if (tabOctet.every((o) => MASQUE.includes(o)) &&
        tabOctet.length == 4 &&
        tabOctet.every((o) => !isNaN(o))) {
        return true;
    }
    else
        return false;
};
exports.check = check;
const isCidr = (cidr) => {
    if (/^[\/](((1|2)?[1-9])|10|(3[1-2]))$/.test(cidr))
        return true;
    else
        false;
};
