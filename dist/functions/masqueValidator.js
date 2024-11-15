"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.masqueValidator = void 0;
const masqueValidator = (masque) => {
    if (/^[\/](((1|2)?[1-9])|10|(3[1-2]))$/.test(masque)) {
        console.log("cid");
    }
    const tabmasque = masque.split(".").map((octet) => Number(octet));
    const [octet1, octet2, octet3, octet4] = tabmasque;
    if (octet1 != 255 && tabmasque.splice(1).every((octet) => octet == 0)) {
        // 1.0.0.0
        console.log("Octet 1 correct" + masque);
    }
    else if ((octet2 != 255 &&
        octet1 == 255 &&
        tabmasque.slice(0, 2).every((octet) => octet == 0)) ||
        (tabmasque.slice(0, 2).every((octet) => octet == 255) &&
            tabmasque.slice(0, 2).every((octet) => octet == 0)) ||
        (tabmasque.slice(0, 2).every((octet) => octet == 255) &&
            octet3 != 255 &&
            octet4 == 0)) {
        // 255.255.0.0 / 255.255.1.34
        console.log("Octet 2 correct" + masque);
    }
    else if ((octet3 != 255 &&
        tabmasque.slice(0, 2).every((octect) => octect == 255) &&
        octet4 == 0) ||
        (tabmasque.slice(0, 3).every((o) => o == 255) && octet4 != 255)) {
        console.log("Octet 3 correct " + masque);
    }
};
exports.masqueValidator = masqueValidator;
