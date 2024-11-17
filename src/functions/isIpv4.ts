export const  isIpv4 = (ip: string):boolean=>{
    const REGEX =   /^[0-9]{1,3}$/;
       if(ip.split('.').every(o =>  REGEX.test(o) && +o <= 255))return true
       else return false
}