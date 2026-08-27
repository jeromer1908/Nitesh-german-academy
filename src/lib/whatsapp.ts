export const WHATSAPP_NUMBER = '919211038916';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Nitesh, I am interested in your online German language classes. I would like to know more about the courses and upcoming batches.';
