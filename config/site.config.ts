import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    // TODO cliente: reemplazar por la URL final cuando esté el dominio.
    url: "https://chiquipeludos.com.ar",
    defaultLocale: "es",
  },
  business: {
    name: "ChiquiPeludos",
    legalName: "ChiquiPeludos — Tienda para mascotas",
    logoText: "ChiquiPeludos",
    logo: "/logo.jpg",
    // TODO cliente: reemplazar teléfono y WhatsApp por los reales.
    phone: "+54 9 223 555-1234",
    whatsapp: "5492235551234",
    // TODO cliente: reemplazar por la dirección real del local.
    address: "Av. Ejemplo 1234, Buenos Aires",
    mapUrl: "https://maps.google.com/?q=ChiquiPeludos",
    instagram: "chiquipeludos_pet",
    hours: {
      // TODO cliente: confirmar los horarios reales.
      es: "Lun a Sáb de 9 a 20 hs",
      en: "Mon to Sat, 9am to 8pm",
    },
  },
  brand: {
    headingFont: "Fredoka",
    bodyFont: "Nunito",
  },
  sections: ["hero", "offerings", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Tienda para mascotas",
      en: "Pet store",
    },
    title: {
      es: "Todo para consentir a tu mejor amigo",
      en: "Everything to spoil your best friend",
    },
    subtitle: {
      es: "Alimentos, accesorios, plantas y semillas. Las mejores marcas para perros, gatos y cada integrante peludo de tu familia.",
      en: "Food, accessories, plants and seeds. The best brands for dogs, cats and every furry member of your family.",
    },
    ctaText: {
      es: "Hacé tu pedido",
      en: "Place your order",
    },
    backgroundImage: "/hero.png",
  },
  offerings: {
    kind: "products",
    title: {
      es: "Alimentos",
      en: "Pet food",
    },
    subtitle: {
      es: "Las marcas que más se eligen en el barrio, siempre fresquitas y al mejor precio.",
      en: "The brands most chosen in the neighborhood, always fresh and at the best price.",
    },
    items: [
      {
        name: { es: "Bacán Adultos", en: "Bacán Adults" },
        description: {
          es: "Balanceado completo para perros adultos. La nutrición confiable de todos los días.",
          en: "Complete kibble for adult dogs. Reliable everyday nutrition.",
        },
        price: "$32.400",
        image: "/alimento-bacan.jpg",
      },
      {
        name: { es: "Estampa Criadores", en: "Estampa Criadores" },
        description: {
          es: "Fórmula de alto rendimiento con 22% de proteínas y Omega 3, 6 y 9 para perros adultos.",
          en: "High-performance formula with 22% protein and Omega 3, 6 and 9 for adult dogs.",
        },
        price: "$42.600",
        image: "/alimento-estampa-criadores.jpg",
      },
      {
        name: { es: "Raza Perros Adultos", en: "Raza Adult Dogs" },
        description: {
          es: "Sabor carne con 21% de proteínas de alta calidad, sin colorantes ni conservantes.",
          en: "Beef flavor with 21% high-quality protein, no dyes or preservatives.",
        },
        price: "$37.400",
        image: "/alimento-raza-perros.jpg",
      },
      {
        name: { es: "BIOMAX Premium", en: "BIOMAX Premium" },
        description: {
          es: "Premium para razas grandes. Carne, pollo y arroz para una digestión sana.",
          en: "Premium for large breeds. Beef, chicken and rice for healthy digestion.",
        },
        price: "$30.600",
        image: "/alimento-biomax.jpg",
      },
      {
        name: { es: "Gooster Special Premium", en: "Gooster Special Premium" },
        description: {
          es: "100% natural con carne vacuna. Más energía y un pelaje brillante para tu perro.",
          en: "100% natural with beef. More energy and a shiny coat for your dog.",
        },
        price: "$52.000",
        image: "/alimento-gooster.jpg",
      },
      {
        name: { es: "Profesional VET", en: "Profesional VET" },
        description: {
          es: "Alimento premium para razas medianas y grandes. Cuidado profesional en cada plato.",
          en: "Premium food for medium and large breeds. Professional care in every bowl.",
        },
        price: "$52.400",
        image: "/alimento-profesional-vet.jpg",
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Nuestra historia",
      en: "Our story",
    },
    title: {
      es: "Una tienda hecha por amantes de los animales",
      en: "A store built by animal lovers",
    },
    body: {
      es: [
        "ChiquiPeludos nació del amor por los animales y de las ganas de tener, en el barrio, un lugar donde encontrar todo para ellos sin vueltas. Empezamos chiquitos y fuimos creciendo junto a cada familia que nos eligió.",
        "Hoy ofrecemos alimentos de las mejores marcas, accesorios, plantas y semillas, con la misma atención de siempre: cercana, honesta y pensada para que tu mascota viva mejor. Pasá, consultanos y te ayudamos a elegir lo justo para ella.",
      ],
      en: [
        "ChiquiPeludos was born out of love for animals and the wish to have, right in the neighborhood, one place to find everything for them with no hassle. We started small and grew alongside every family that chose us.",
        "Today we offer food from the best brands, accessories, plants and seeds, with the same care as always: close, honest and focused on helping your pet live better. Drop by, ask us and we'll help you pick exactly what they need.",
      ],
    },
    highlights: [
      { value: "+20", label: { es: "Marcas de alimento", en: "Food brands" } },
      { value: "🐾", label: { es: "Perros, gatos y más", en: "Dogs, cats & more" } },
      { value: "🚚", label: { es: "Envíos a domicilio", en: "Home delivery" } },
    ],
    image: "/about.png",
  },
  contact: {
    title: {
      es: "Vení a conocernos",
      en: "Come visit us",
    },
    subtitle: {
      es: "Escribinos por WhatsApp y coordinamos tu pedido o tu consulta al toque.",
      en: "Message us on WhatsApp and we'll sort out your order or question right away.",
    },
    whatsappMessage: {
      es: "¡Hola ChiquiPeludos! Quiero hacer una consulta 🐾",
      en: "Hi ChiquiPeludos! I'd like to make an inquiry 🐾",
    },
  },
  seo: {
    title: {
      es: "ChiquiPeludos — Tienda para mascotas | Alimentos y accesorios",
      en: "ChiquiPeludos — Pet store | Food and accessories",
    },
    description: {
      es: "Tienda para mascotas: alimentos de las mejores marcas para perros y gatos, accesorios, plantas y semillas. Atención cercana y envíos a domicilio. ¡Escribinos!",
      en: "Pet store: top-brand food for dogs and cats, accessories, plants and seeds. Friendly service and home delivery. Message us!",
    },
    keywords: [
      "petshop",
      "tienda para mascotas",
      "alimento para perros",
      "alimento para gatos",
      "accesorios para mascotas",
      "chiquipeludos",
    ],
    ogImage: "/hero.png",
  },
};
