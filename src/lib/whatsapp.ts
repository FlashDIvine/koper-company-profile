export const getWhatsAppLink = (message: string): string => {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6285776965484";
  const cleanNumber = rawNumber.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
};

export const getProductOrderLink = (productName: string): string => {
  const template = `Halo KOPER! Saya tertarik dengan menu ${productName}. Bisa minta informasi pemesanan dan ketersediaannya?`;
  return getWhatsAppLink(template);
};

export const getDefaultWhatsAppLink = (): string => {
  const defaultText = "Halo KOPER! Saya ingin memesan kopi. Bisa minta info menu hari ini?";
  return getWhatsAppLink(defaultText);
};
