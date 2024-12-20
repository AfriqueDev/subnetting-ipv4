interface typeSubnet {
  name: string;
  host: number;
}
interface infosVlsm {
  ip: string;
  masque: number;
  subnet: typeSubnet[];
}
type resultVlsm = {
  info: { ip: string; masque: number; subnet: { name: string; host: number } };
  plan: typePlanAdressage;
};
interface typePlanAdressage {
  adresseSousReseau: string;
  premierAssignable: string;
  dernierAssignable: string;
  broadCast: string;
  adresseSousReseauSuivant: string;
  nombreAdresseIp: string;
  masqueCidrDecimal: string;
}
interface typeFlsmInfo {
  ip: string;
  masque: number;
  nbrSubnet: number;
}
interface info {
  ip: string;
  masque: number;
}
interface typeError {
   error:{
     message: string,
     description: string,
     fix: string,
     data:any
   }
}

export { typeFlsmInfo, info,typePlanAdressage,typeSubnet,infosVlsm,resultVlsm, typeError}