export interface Product {
  id: string;
  name: string;
  price: number;
  isGuessedPrice: boolean;
  description: string;
  details?: string;
  imagePath: string; // Resolves to downloaded photos or fallbacks
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  text: string;
  rating: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const siteContent = {
  hero: {
    title: "Chocolates from Ranaghat.",
    subtitle: "Chocolates hand-tempered on marble in our West Bengal home kitchen, packed with insulation sheets, and shipped directly to you.",
    ctaText: "Order on WhatsApp",
  },
  
  products: [
    {
      id: "dubai-kunafa",
      name: "The OG Dubai Pistachio Kunafa Bar",
      price: 399, // GUESSED PRICE
      isGuessedPrice: true,
      description: "Crispy toasted kunafa pastry blended with creamy pistachio paste, encased in dark chocolate.",
      details: "Available in Medium, Semi Large, and Large sizes. Made fresh to order.",
      imagePath: "/photos/post_2.jpg", // This corresponds to post_2.jpg which is the Kunafa bar!
      category: "Specialty Bars"
    },
    {
      id: "custom-name-bar",
      name: "Customised Name Chocolate Bar",
      price: 199, // REAL PRICE FROM CAPTION
      isGuessedPrice: false,
      description: "Personalized chocolate bars with custom names or lettering. The ultimate custom gift.",
      details: "Choose your message, chocolate base (milk, dark, or white), and accents.",
      imagePath: "/photos/post_1.jpg", // This corresponds to post_1.jpg which is the customized name bar!
      category: "Custom Creations"
    },
    {
      id: "assorted-gift-box",
      name: "Assorted Handmade Chocolate Box",
      price: 499, // GUESSED PRICE
      isGuessedPrice: true,
      description: "An elegant gift box filled with a selection of our finest chocolates in assorted shapes and flavors.",
      details: "Available in boxes of 6, 12, or 24. Perfect for anniversaries, birthdays, and festivals.",
      imagePath: "/photos/post_3.jpg", // Assorted box post
      category: "Gift Boxes"
    },
    {
      id: "chocolate-lollipops",
      name: "Handmade Chocolate Lollipops",
      price: 99, // GUESSED PRICE
      isGuessedPrice: true,
      description: "Fun, themed chocolate lollipops and chocolate treats, loved by kids and adults alike.",
      details: "Great as party favors or customized event treats.",
      imagePath: "/photos/post_0.jpg", // Lollipop post
      category: "Treats"
    }
  ] as Product[],

  testimonials: [
    {
      id: "t1",
      name: "Rishi",
      handle: "aka_rishi99",
      text: "The customized name bar was amazing! The chocolate quality is top-notch and the lettering looked perfect. Thank you so much!",
      rating: 5
    },
    {
      id: "t2",
      name: "Soumallya",
      handle: "meeku_119",
      text: "Tried the Dubai Pistachio Kunafa bar and it is absolutely brilliant. The crunch of the kunafa and the richness of pistachio are perfectly balanced.",
      rating: 5
    },
    {
      id: "t3",
      name: "Budhadittya",
      handle: "budhadittyaghosh",
      text: "Highly recommend ANMICO. Fast shipping all the way to Kolkata, safe packaging, and delicious chocolates. Will order again!",
      rating: 5
    }
  ] as Testimonial[],

  faqs: [
    {
      id: "faq-1",
      question: "How do I place an order?",
      answer: "Ordering is simple. Tap any WhatsApp button on the site to start a chat with us. Let us know which chocolates you would like, any customizations (like names or sizes), and your shipping address. We will calculate the total and share payment details."
    },
    {
      id: "faq-2",
      question: "Do you ship chocolates all over India?",
      answer: "Yes, we ship our handmade chocolates across India from Ranaghat, West Bengal. We package them securely with insulated wrapping to ensure they arrive fresh and in perfect shape."
    },
    {
      id: "faq-3",
      question: "What payment methods do you accept?",
      answer: "We accept online payments only. You can pay securely using UPI (GPay, PhonePe, Paytm), bank transfer, or card. We do not offer Cash on Delivery (COD) as all products are custom-made to order."
    },
    {
      id: "faq-4",
      question: "Can I customize the text on the chocolate bars?",
      answer: "Yes! Customized name and message chocolate bars are our specialty. Let us know the exact text, letters, or designs you would like in our WhatsApp chat."
    },
    {
      id: "faq-5",
      question: "How long will it take to receive my order?",
      answer: "Custom chocolates are made fresh and take 1-2 days to prepare. Shipping usually takes 3-5 business days depending on your location in India."
    }
  ] as FAQ[]
};
