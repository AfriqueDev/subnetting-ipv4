"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const getSaut_js_1 = require("./functions/getSaut.js");
const masqueCidrToDecimal_js_1 = require("./functions/masqueCidrToDecimal.js");
const nbrOfByte_js_1 = require("./functions/nbrOfByte.js");
const sortTabSubnet_js_1 = require("./functions/sortTabSubnet.js");
//APP SUBNETING BY AFRIQUEDEV
// const getSaut = (masqueCidr: number) => {
//   const sauts = [128, 64, 32, 16, 8, 4, 2, 1];
//   let saut = 0;
//   const masque = "".padEnd(masqueCidr, "1").padEnd(32, "0").split("");
//   const tabOctet = Array.from({ length: 4 }, (j, idex) => masque.splice(0, 8));
//   for (let i = 3; i >= 0; i--)
//     if (tabOctet[i].includes("1")) {
//       saut = sauts[tabOctet[i].lastIndexOf("1")];
//       break;
//     }
//   return saut;
// };
// const getClassMasque = (masque: number): string => {
//   let classe = "";
//   if (masque <= 8) classe = "a";
//   else if (masque <= 23) classe = "b";
//   else if (masque >= 24) classe = "c";
//   return classe;
// };
const PlanAdressage = (info) => {
    const { ip, masque } = info;
    let [octet1, octet2, octet3, octet4] = ip.split(".").map((o) => Number(o));
    let octect1SrS = octet1, octect2SrS = octet2, octet3SrS = octet3;
    let initSaut = (0, getSaut_js_1.getSaut)(masque);
    let increSaut = 0;
    let result;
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
};
const totalAdresseIp = (masqueCird) => {
    return `2<sup>32-${masqueCird}</sup> = ${2 ** (32 - masqueCird)}(Assignable: ${2 ** (32 - masqueCird)}-2 = ${2 ** (32 - masqueCird) - 2})`;
};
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
const FLSM = (info) => {
    const { masque, ip, nbrSubnet: nbrSubnet } = info;
    //Nombre de bite a emprinter
    let bite = 0;
    do
        bite++;
    while (2 ** bite < nbrSubnet);
    //New masque
    const MASQUE = masque + bite;
    //New ip
    const IP = fixOctet({ ip: ip, masque: MASQUE });
    //Saut
    let saut = (0, getSaut_js_1.getSaut)(masque);
    const tabSubneting = [];
    for (let i = 0; i < nbrSubnet; i++) {
        if (i == 0)
            tabSubneting.push(PlanAdressage({ ip: IP, masque: MASQUE }));
        else
            tabSubneting.push(PlanAdressage({
                masque: MASQUE,
                ip: tabSubneting[i - 1].adresseSousReseauSuivant,
            }));
    }
    return tabSubneting;
};
const data = {
    ip: "172.16.0.0",
    masque: 16,
    subnet: [
        { name: "RH", host: 200 },
        { name: "R&D", host: 200 },
        { name: "DEV", host: 28 },
        { name: "INFOGR", host: 28 },
        { name: "INFOGR", host: 12 },
        { name: "PP", host: 2 },
        { name: "DD", host: 2 },
        { name: "BB", host: 2 },
    ],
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
const fnResult = (info) => {
    const { ip, masque, subnet } = info;
    return {
        info: { ip, masque, subnet },
        plan: PlanAdressage({ ip, masque }),
    };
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
const VLSM = (info) => {
    const resultSubnet = [];
    const { ip, masque } = info;
    const SUBNETS = (0, sortTabSubnet_js_1.sortSubnetVlsm)(info.subnet);
    const NEWMASQUE = 32 - (0, nbrOfByte_js_1.nbrofByte)(SUBNETS[0].host);
    const SAUT = (0, getSaut_js_1.getSaut)(NEWMASQUE);
    const newIp = fixOctet2({ ip, masque: NEWMASQUE });
    resultSubnet.push({
        info: { ip: newIp, masque: NEWMASQUE, subnet: SUBNETS[0] },
        plan: PlanAdressage({ ip: newIp, masque: NEWMASQUE }),
    });
    SUBNETS.forEach(({ name, host }, index) => {
        if (index > 0) {
            const { ip, masque, subnet } = resultSubnet[index - 1].info;
            resultSubnet.push(miniVlsm({ ip, masque, subnet: { name, host: host <= 2 ? 4 : host } }));
        }
    });
    return resultSubnet;
};
// createWriteStream("resultVlsm.json", "utf8").write(JSON.stringify(VLSM(data)));
// VLSM(data);
// const sortTabVLMS = (tab: number[])=> tab.sort((a,b)=> a < b ? 1 : -1);
// console.time("Time laps");
// console.log(FLSM({ ip: "172.16.0.0", masque:16,nbrSubnet: 8,}))
// console.timeEnd("Time laps");
// FLSM({ ip: "192.168.0.0", masque: 10, nbrSubnet: 10 });
// console.log(getInfo({ masque: 29, ip: "192.168.52.0" }));
// console.log(net.isIPv4('255.255.255.255'));
console.log(FLSM({ ip: "172.16.1.1", masque: 16, nbrSubnet: 8 }));
