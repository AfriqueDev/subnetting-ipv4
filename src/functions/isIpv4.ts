export const isIpv4 = (ip: string): boolean => {
  const REGEX = /^([1-9]{1,3}|[0])$/;
  if (
    ip.split(".").every((o) => REGEX.test(o) && +o <= 255) &&
    ip.split(".").length == 4
  )
    return true;
  else return false;
};
