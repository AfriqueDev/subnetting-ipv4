import { Subneting } from "./class/Subneting.js";
import { masqueDecimalToCidr } from "./functions/masqueDecimalToCidr.js";
import {isMasque} from "./functions/isMasque.js";
import {isCidr} from "./functions/isCidr.js";
import { ipToBynary } from "./functions/ipToBynary.js";
import { ipToDecimal } from "./functions/ipToDecimal.js";
import { isIpv4 } from "./functions/isIpv4.js";
import { masqueCidrToDecimal } from "./functions/masqueCidrToDecimal.js";

const dataVlsm = {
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
const dataVlsm2 = {
  ip: "172.16.0.0",
  masque: 30,
  subnet: [
    { name: "Service informatique", host: 10000 },
    { name: "Service Achat", host: 16 },
    { name: "Service Comptabilité", host: 120 },
  ],
};
const dataPlan = { ip: "10.50.111.22", masque: 7 };
const dataFlsm = { ip: "192.168.0.0", masque:24 , nbrSubnet: 6 };
const dataIp = '192.168.0.';

console.log(isMasque("255.255.128.0"));
//  console.log(Subneting.VLSM(dataVlsm))
// console.log(isIpv4(dataIp));
// console.log(ipToDecimal('11111111.11111011.11111111.00000000'))
// console.log(Subneting.FLSM(dataFlsm))
// console.log(Subneting.PlanAdressage(dataPlan))
// console.log(masqueValidator('255'))
// console.log(masqueDecimalToCidr('255.255.255.128'))
// console.log(isMasque('0.0.0.0'))

/**
 * **** Plan d'adressage ****
 * I. Ip doit être conforme à une adresse IPV4 
 * I. Le masque doit être conforme
 */

/**
 **** Régle de gestion FLSM ****
 * I.Adresse ip. 
 *  1. Elle doit etre conforme au ipv4.
 *  2. Elle peut etre fournir en binaire ou en decimal
 * II.Le forma du masque doit etre conforme
 * III. Celon le nombre de sous-reseau voulu il doit avoir sufissament de bit dans la partie hôte a enprinter pour crée le nombre de sous-réseau.
 * 
 */

 /**
  * Régle de gestion Vlsm
  * I. Adresse ip 
  *  1. Elle doit être conforme à une adresse ipv4 
  *  2. Elle peut être fournir en binaire ou en decimal
  * II. Masque, Elle doit être coforme.
  * III. Sous-réseau 
  *  1. Elle doit être au format  {name: string, host:number}[].
  *  2.Elle peut être fourni range ou non.
  * IV. Le nombre de bit a accomode pour le sous réseau eyan le plus grand nombre d'host doit être  égal ou inferieur au nombre de bit de la partie hôte du masque.
  */
