"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Subneting = void 0;
const getSaut_js_1 = require("../functions/getSaut.js");
const isIpv4_js_1 = require("../functions/isIpv4.js");
const masqueCidrToDecimal_js_1 = require("../functions/masqueCidrToDecimal.js");
const nbrOfByte_js_1 = require("../functions/nbrOfByte.js");
const sortTabSubnet_js_1 = require("../functions/sortTabSubnet.js");
const fixOctet = (info) => {
    const { ip, masque } = info;
    let IP = ip.split(".");
    if (masque <= 8)
        IP.splice(0, 1, "0");
    else if (masque <= 16)
        IP.splice(1, 1, "0");
    else if (masque <= 24)
        IP.splice(2, 1, "0");
    else
        IP.splice(3, 1, "0");
    return IP.join(".");
};
const fixOctet2 = (info) => {
    const { ip, masque } = info;
    let [octect, octect2, octect3, octect4] = ip.split(".");
    let result = [];
    if (masque <= 8)
        result = ["0", "0", "0", "0"];
    else if (masque <= 16)
        result = [octect, "0", "0", "0"];
    else if (masque <= 24)
        result = [octect, octect2, "0", "0"];
    else
        result = [octect, octect2, octect3, "0"];
    return result.join(".");
};
class Subneting {
    static PlanAdressage(info) {
        const { ip, masque } = info;
        let [octet1, octet2, octet3, octet4] = ip.split(".").map((o) => Number(o));
        let octect1SrS = octet1, octect2SrS = octet2, octet3SrS = octet3;
        let initSaut = (0, getSaut_js_1.getSaut)(masque);
        let increSaut = 0;
        let result;
        const totalAdresseIp = (masqueCird) => {
            return `2<sup>32-${masqueCird}</sup> = ${2 ** (32 - masqueCird)}(Assignable: ${2 ** (32 - masqueCird)}-2 = ${2 ** (32 - masqueCird) - 2})`;
        };
        if (masque <= 8) {
            while (true) {
                if (octet1 >= increSaut)
                    increSaut += initSaut;
                else
                    break;
            }
            result = {
                adresseSousReseau: `${increSaut - initSaut}.0.0.0`,
                premierAssignable: `${increSaut - initSaut}.0.0.1`,
                dernierAssignable: `${increSaut - 1}.255.255.254`,
                broadCast: `${increSaut - 1}.255.255.255`,
                adresseSousReseauSuivant: `${increSaut}.0.0.0`,
                nombreAdresseIp: `${2 ** (32 - masque)}(Assignable ${2 ** (32 - masque)}-2 = ${2 ** (32 - masque) - 2})`,
                masqueCidrDecimal: `/${masque} = ${(0, masqueCidrToDecimal_js_1.masqueCidrToDecimal)(masque)}`,
            };
        }
        else if (masque <= 16) {
            while (true) {
                if (octet2 >= increSaut) {
                    increSaut += initSaut;
                    if (increSaut > 255)
                        octect1SrS += 1;
                }
                else
                    break;
            }
            result = {
                adresseSousReseau: `${octet1}.${increSaut - initSaut}.0.0`,
                premierAssignable: `${octet1}.${increSaut - initSaut}.0.1`,
                dernierAssignable: `${octet1}.${increSaut - 1}.255.254`,
                broadCast: `${octet1}.${increSaut - 1}.255.255`,
                adresseSousReseauSuivant: `${octect1SrS}.${increSaut > 255 ? 0 : increSaut}.0.0`,
                nombreAdresseIp: totalAdresseIp(masque),
                masqueCidrDecimal: `/${masque} = ${(0, masqueCidrToDecimal_js_1.masqueCidrToDecimal)(masque)}`,
            };
        }
        else if (masque <= 24) {
            while (true) {
                if (octet3 >= increSaut) {
                    increSaut += initSaut;
                    if (increSaut > 255) {
                        octect2SrS += 1;
                        if (octect2SrS > 255)
                            octect1SrS += 1;
                    }
                }
                else
                    break;
            }
            result = {
                adresseSousReseau: `${octet1}.${octet2}.${increSaut - initSaut}.0`,
                premierAssignable: `${octet1}.${octet2}.${increSaut - initSaut}.1`,
                dernierAssignable: `${octet1}.${octet2}.${increSaut - 1}.254`,
                broadCast: `${octet1}.${octet2}.${increSaut - 1}.255`,
                adresseSousReseauSuivant: `${octect1SrS}.${octect2SrS}.${increSaut > 255 ? 0 : increSaut}.0`,
                nombreAdresseIp: totalAdresseIp(masque),
                masqueCidrDecimal: `/${masque} = ${(0, masqueCidrToDecimal_js_1.masqueCidrToDecimal)(masque)}`,
            };
        }
        else {
            while (true) {
                if (octet4 >= increSaut) {
                    increSaut += initSaut;
                    if (increSaut > 255) {
                        octet3SrS += 1;
                        if (octet3SrS > 255)
                            octect2SrS += 1;
                        if (octect2SrS > 255)
                            octect1SrS += 1;
                    }
                }
                else
                    break;
            }
            result = {
                adresseSousReseau: `${octet1}.${octet2}.${octet3}.${increSaut - initSaut}`,
                premierAssignable: `${octet1}.${octet2}.${octet3}.${increSaut - initSaut + 1}`,
                dernierAssignable: `${octet1}.${octet2}.${octet3}.${increSaut - 2}`,
                broadCast: `${octet1}.${octet2}.${octet3}.${increSaut - 1}`,
                adresseSousReseauSuivant: `${octect1SrS}.${octect2SrS}.${octet3SrS}.${increSaut > 255 ? 0 : increSaut}`,
                nombreAdresseIp: totalAdresseIp(masque),
                masqueCidrDecimal: `/${masque} = ${(0, masqueCidrToDecimal_js_1.masqueCidrToDecimal)(masque)}`,
            };
        }
        return result;
    }
    static FLSM(info) {
        const { masque, ip, nbrSubnet } = info;
        //Nombre de bite a emprinter
        let bite = (0, nbrOfByte_js_1.nbrofByte)(nbrSubnet);
        //Verification des valeur
        const biteHote = 32 - masque;
        if (!(0, isIpv4_js_1.isIpv4)(ip) || masque > 32 || biteHote < bite)
            return false;
        //****
        //New masque
        const MASQUE = masque + bite;
        //New ip
        const IP = fixOctet({ ip: ip, masque: MASQUE });
        //Saut
        let saut = (0, getSaut_js_1.getSaut)(masque);
        const tabSubneting = [];
        for (let i = 0; i < nbrSubnet; i++) {
            if (i == 0)
                tabSubneting.push(Subneting.PlanAdressage({ ip: IP, masque: MASQUE }));
            else
                tabSubneting.push(Subneting.PlanAdressage({
                    masque: MASQUE,
                    ip: tabSubneting[i - 1].adresseSousReseauSuivant,
                }));
        }
        return tabSubneting;
    }
    static VLSM(info) {
        const resultSubnet = [];
        const { ip, masque } = info;
        const SUBNETS = (0, sortTabSubnet_js_1.sortSubnetVlsm)(info.subnet);
        const NEWMASQUE = 32 - (0, nbrOfByte_js_1.nbrofByte)(SUBNETS[0].host);
        const newIp = fixOctet2({ ip, masque: NEWMASQUE });
        //Verification data
        const biteHost = 32 - masque;
        if (!(0, isIpv4_js_1.isIpv4)(ip) || masque > 32 || biteHost < (0, nbrOfByte_js_1.nbrofByte)(SUBNETS[0].host))
            return new Error("données invalide");
        //****
        const fnResult = (info) => {
            const { ip, masque, subnet } = info;
            return {
                info: { ip, masque, subnet },
                plan: Subneting.PlanAdressage({ ip, masque }),
            };
        };
        const fnNewIp = (info) => {
            const { ip, saut, masque } = info;
            const [octet1, octet2, octet3, octet4] = ip.split(".").map((o) => +o);
            let newIp;
            if (masque <= 8)
                newIp = `${octet1 + saut}.${octet2}.${octet3}.${octet4}`;
            else if (masque <= 16)
                newIp = `${octet1}.${octet2 + saut}.${octet3}.${octet4}`;
            else if (masque <= 24)
                newIp = `${octet1}.${octet2}.${octet3 + saut}.${octet4}`;
            else
                newIp = `${octet1}.${octet2}.${octet3}.${octet4 + saut}`;
            return newIp;
        };
        const miniVlsm = (info) => {
            let result;
            const { ip, masque, subnet } = info;
            const host = subnet.host;
            let saut;
            let newIp;
            if ((0, nbrOfByte_js_1.nbrofByte)(host) == 32 - masque) {
                saut = (0, getSaut_js_1.getSaut)(masque);
                newIp = fnNewIp({ ip, saut, masque });
                result = fnResult({ ip: newIp, masque, subnet });
            }
            else {
                let byte = (0, nbrOfByte_js_1.nbrofByte)(host);
                const newMasque = 32 - byte;
                saut = (0, getSaut_js_1.getSaut)(masque);
                newIp = fnNewIp({ ip, saut, masque });
                result = fnResult({ ip: newIp, masque: newMasque, subnet });
            }
            return result;
        };
        resultSubnet.push({
            info: { ip: newIp, masque: NEWMASQUE, subnet: SUBNETS[0] },
            plan: Subneting.PlanAdressage({ ip: newIp, masque: NEWMASQUE }),
        });
        SUBNETS.forEach(({ name, host }, index) => {
            if (index > 0) {
                const { ip, masque, subnet } = resultSubnet[index - 1].info;
                resultSubnet.push(miniVlsm({ ip, masque, subnet: { name, host: host <= 2 ? 4 : host } }));
            }
        });
        return resultSubnet;
    }
}
exports.Subneting = Subneting;
