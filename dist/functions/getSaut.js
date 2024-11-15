"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSaut = void 0;
//refactori
function getSaut(masq) {
    const sheet = [128, 64, 32, 16, 8, 4, 2, 1];
    let tmpMasque = masq;
    while (true) {
        if (tmpMasque > 8)
            tmpMasque -= 8;
        else
            break;
    }
    return sheet[tmpMasque - 1];
}
exports.getSaut = getSaut;
