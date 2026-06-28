export const siteConfig = {
  name: "Anmico Chocolates",
  tagline: "Small Batch Handmade Chocolates",
  description: "Exquisite handmade chocolates, customized chocolate bars, and luxury gift boxes shipping all over India from Ranaghat, West Bengal.",
  instagramUrl: "https://www.instagram.com/anmico_chocolates",
  facebookUrl: "https://www.facebook.com/share/17tCAQUBnD/",
  location: "Ranaghat, Nadia, West Bengal, India",
  shipping: "All over India shipping available",
  payment: "Online payments only (UPI, NetBanking, Cards)",
  
  // Contact details - owner should update this
  contact: {
    whatsapp: "+919999999999", // GUESSED: Owner must update to their real WhatsApp number
    email: "hello@anmicochocolates.com", // GUESSED: Owner must update
  },

  // Metadata for Open Graph and SEO
  metadata: {
    title: "Anmico Chocolates | Handmade & Customized Chocolates India",
    description: "Handmade chocolates and custom name bars. Made in Ranaghat, Nadia, and shipped nationwide. Order via WhatsApp.",
    siteUrl: "https://anmicochocolates.vercel.app", // Placeholder until deployment
  },

  // Generates the pre-filled WhatsApp link
  getWhatsAppLink(message?: string) {
    const defaultMsg = "Hello Anmico Chocolates! I visited your website and would love to enquire about ordering your handmade chocolates. Could you please share your catalog and ordering process?";
    const encodedMsg = encodeURIComponent(message || defaultMsg);
    // Remove '+' and any non-numeric characters for the api link
    const cleanPhone = this.contact.whatsapp.replace(/\+/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
  }
};
