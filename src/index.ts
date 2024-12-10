import { createServer } from "http";
import bodyParser from "body-parser";
import express from "express";
import { Subneting } from "./class/Subneting.js";
import { masqueDecimalToCidr } from "./functions/masqueDecimalToCidr.js";
import { isMasque } from "./functions/isMasque.js";
import { isCidr } from "./functions/isCidr.js";
import { ipToBynary } from "./functions/ipToBynary.js";
import { ipToDecimal } from "./functions/ipToDecimal.js";
import { isIpv4 } from "./functions/isIpv4.js";
import { masqueCidrToDecimal } from "./functions/masqueCidrToDecimal.js";
import { error } from "console";
import { typeFlsmInfo } from "./types/alltypes.js";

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
const dataFlsm = { ip: "192.168.0.0", masque: 24, nbrSubnet: 6 };
const dataIp = "192.168.0.";

const server = express();
server.use(bodyParser.json());

server.post("/flsm", (req, res) => {
   try {
     const {ip, masque,nbrSubnet} = req.body  ;
     if(isIpv4(ip) && isMasque(masque) && nbrSubnet){
         const masquee = masqueDecimalToCidr(masque)
         if(masquee){
           if(Subneting.FLSM({ip,masque: masquee,nbrSubnet}))
           {
             res.writeHead(200,'Succes',{
               "content-type": "application/json"
             })
             res.json(JSON.stringify( Subneting.FLSM({ip,masque:masquee,nbrSubnet})))
           }
         else{
            res.sendStatus(404)
         }
         }
     }
     else {
         res.sendStatus(404)
     }
   } catch(error){
     res.send('Une erreur c\'est produit')
   }
   finally{
     res.end();
   }
});


server.post("/vlsm", (req, res) => {
  try {
    console.log(req.body);
  } finally{
    res.end();
  }
});

server.post("/plan", (req, res) => {
  console.log(req.body);
  res.json(req.body.ip);
});

server.listen(1025, () => console.log("Le server is runing is port 80"));

///////////////////////////////////////////////////////////////////////////
// const server = createServer();
// const PORT = 1025;

// const errorMessage = (status: string, message: string) => {
//   return JSON.stringify({
//     status,
//     message,
//   });
// };
// server
//   .on("request", async (req, res) => {
//     let data: string = "";
//     req.on("data", (chunk) => {
//       data += chunk;
//     });

//     req.on("end", () => {
//       const VERB = req.method;

//       if (VERB === "POST") {
//         const url = req.url;
//         switch (url) {
//           case "/flsm": {
//             res.write("flsm")
//             break;
//           }
//           case "/vlsm": {
//             res.write('vlsm')
//             break;
//           }
//           case "/plan": {
//             res.write('plan')
//             break;
//           }
//           default: {
//             res.writeHead(404);
//             res.end(errorMessage("404", "Chemin nom prien charge /flsm /vlsm /plan"));
//           }
//         }
//         res.end();

//       } else {
//         res.writeHead(404, {
//           "content-type": "application/text",
//         });

//         res.end(errorMessage("404", "Verbe http non prise en charge"));
//       }
//     });
//     req.on("error", () => res.end("impossible de lire les donéé"));
//   })
//   .listen(PORT, () => console.log(`Server runing is localhost:${PORT}`));
//////////////////////////////////////////////////////////////////////////////////////

// const afriqueExpress =  ()=> {
//      const http = createServer()
//      let server;
//      http.on('request',(req,res)=> {
//        server = new class http {
//         get(request: string, fn:(req:Request,res:Response)=> void){
//         }
//      }

//     })
//       return    server
// }

// Citation:  l'argent ne fait pas le bonheur des riche mais fait le bonheur des pauvres => afrique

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
