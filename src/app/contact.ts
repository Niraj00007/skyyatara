function number(value: string | undefined) {
  const digits = (value || "").replace(/\D/g, "");
  if (digits.length === 10) return "91" + digits;
  return /^[1-9]\d{10,14}$/.test(digits) ? digits : "917836920936";
}
export const callNumber = number(process.env.NEXT_PUBLIC_CALL_NUMBER);
const chatNumber = number(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
export function whatsapp(message: string) {
  return "https://wa.me/" + chatNumber + "?text=" + encodeURIComponent(message);
}
