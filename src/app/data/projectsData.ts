// ==========================================
// 1. INTERFACES (TypeScript)
// ==========================================
export interface GalleryItem {
  id: string;
  title?: string;
  imageUrl: string;
  formatLabel: string;
  aspectRatio: string;
  aspectClass: string;
}

export interface ReelItem {
  id: string;
  title?: string;
  videoUrl: string;
  poster: string;
  aspectRatio: "9:16";
}

export interface Project {
  slug: string;
  title: string;
  highlightedWord?: string;
  category: string;
  year: string;
  thumbnail: string;
  heroImage: string;
  description: string;
  linkText?: string;
  linkUrl?: string;
  reels?: ReelItem[];
  // Permite tanto un array de objetos como un array simple de URLs
  gallery?: (GalleryItem | string)[]; 
}

// ==========================================
// 2. TUS DATOS UNIFICADOS
// ==========================================
export const projectsData: Project[] = [
  {
    slug: "mytoli",
    title: "BRANDING E IDENTIDAD",
    highlightedWord: "Mytoli.",
    category: "Branding",
    year: "2023",
    thumbnail: "/mytoli/img_branding_01.webp",
    heroImage: "/mytoli/img_branding_01.webp",
    gallery: [
      "/mytoli/img_branding_03.webp", 
      "/mytoli/img_branding_04.webp", 
      "/mytoli/img_branding_05.webp",
      "/mytoli/img_branding_06.webp",
      "/mytoli/img_branding_07.webp",
      "/mytoli/img_branding_08.webp",
    ],
    description: "Desarrollo de una identidad visual estratégica para My Toli, una marca de comida casera enfocada en una experiencia contemporánea y accesible. El enfoque se centró en construir un lenguaje visual distintivo, capaz de transmitir calidad, cercanía y apetito visual en cada punto de contacto. La propuesta se despliega de forma consistente en packaging, entorno digital y comunicación, consolidando una marca sólida y reconocible.",
  },
  {
    slug: "sitio-procrecer",
    title: "DISEÑO WEB",
    highlightedWord: "Procrecer.",
    category: "Digital Campaign",
    year: "2024",
    thumbnail: "/procrecer/procrecer-1.jpg",
    heroImage: "/procrecer/procrecer-2.jpg",
    gallery: [
      "/procrecer/procrecer-1.jpg",  
      "/procrecer/procrecer-3.jpg", 
      "/procrecer/procrecer-4.jpg",
      "/procrecer/procrecer-5.jpg"
    ],
    description: "Diseño y desarrollo de un sitio web corporativo orientado a comunicar la propuesta de valor de la organización de forma clara y profesional. El proyecto priorizó una experiencia de navegación intuitiva, una arquitectura de información enfocada en los servicios y una interfaz responsive alineada con su misión de promover el bienestar, el liderazgo y el desarrollo organizacional.",
    linkText: "Ver sitio",
    linkUrl: "https://procrecer.cl/"
  },
  {
    slug: "contenido-redes",
    title: "DIRECCIÓN DE ARTE Y",
    highlightedWord: "Contenido para Redes",
    category: "Contenido Visual & Social Media",
    year: "2026",
    thumbnail: "/social-media/img4.png",
    heroImage: "/social-media/img_redes_01.jpeg",
    description: "Diseño gráfico, dirección de arte y creación de contenido visual en formato vertical (Stories/Post) pensado para potenciar la presencia de marca en Instagram y TikTok.",
    gallery: [
      {
        id: "img-1",
        title: "Enerlife",
        imageUrl: "/social-media/img-1.png",
        formatLabel: "Instagram Post",
        aspectRatio: "1080x1350",
        aspectClass: "aspect-[9/16]",
      },
      {
        id: "img-2",
        title: "Enerfile",
        imageUrl: "/social-media/img-2.png",
        formatLabel: "Instagram Post",
        aspectRatio: "1080x1920",
        aspectClass: "aspect-[9/16]",
      },
      {
        id: "img-3",
        title: "Aquitana",
        imageUrl: "/social-media/img-3.png",
        formatLabel: "Instagram Post",
        aspectRatio: "1080x1350",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "img-4",
        title: "Infografía Informativa",
        imageUrl: "/social-media/img-4.png",
        formatLabel: "Instagram Post",
        aspectRatio: "1080x1350",
        aspectClass: "aspect-[9/16]",
      },
      {
        id: "img-5",
        title: "Anuncio de Ofertas",
        imageUrl: "/social-media/img-5.png",
        formatLabel: "Instagram Post",
        aspectRatio: "1080x1350",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "img-6",
        title: "Llamado a la Acción (CTA)",
        imageUrl: "/social-media/img-6.png",
        formatLabel: "Instagram Post",
        aspectRatio: "1080x1350",
        aspectClass: "aspect-[9/16]",
      },
    ]
  },
  {
    slug: "Sito-web-Konabil",
    title: "SITIO WEB Y UX/UI",
    highlightedWord: "Konabil.",
    category: "UX/UI, Diseño Web, Desarrollo WordPress, WooCommerce, Optimización de Conversión.",
    year: "2024",
    thumbnail: "/konabil/Konabil-mockup-1080x1080-4.jpg",
    heroImage: "/konabil/Konabil-mockup-1920x1080-4.jpg",
    gallery: [
      "/konabil/Konabil-mockup-1080x1080.jpg", 
      "/konabil/Konabil-mockup-1080x1080-5.jpg", 
      "/konabil/Konabil-mockup-1920x1080-2.jpg", 
      "/konabil/Konabil-mockup-1080x1080-4.jpg"
    ],
    description: "Diseño y desarrollo de un e-commerce enfocado en ofrecer una experiencia de compra clara, rápida e intuitiva. El proyecto contempló el diseño UX/UI, la arquitectura de información, la implementación en WordPress con WooCommerce y la optimización del recorrido de compra para mejorar la conversión. Además, se integraron formularios de contacto, herramientas de seguimiento para campañas digitales y una estructura preparada para escalar el catálogo y la presencia online de la marca.",
    linkText: "Ver sitio",
    linkUrl: "https://www.konabil.com/konabilcom/"
  },
  {
    slug: "reels",
    title: "REELS",
    highlightedWord: " y Video Ads",
    category: "Producción Audiovisual & Motion Graphics",
    year: "2026",
    thumbnail: "/videos/numbuzin-reel.mp4",
    videoUrl: "/videos/portada-1.mp4",
    description: "Secuencias animadas que muestran desde el logotipo de tu marca, y narran lo que buscas mostrar al mundo; integrando un poco de la historia de tu marca en cada video.",
    reels: [
      {
        id: "reel-1",
        title: "Informe de Resultados",
        videoUrl: "/videos/Motion08.mp4",
        poster: "/konabil/Konabil-mockup-1080x1080.jpg",
        aspectRatio: "9:16"
      },
      {
        id: "reel-2",
        title: "Bicicletas y Motos eléctricas",
        videoUrl: "/videos/Motion02.mp4",
        poster: "/konabil/Konabil-mockup-1080x1080.jpg",
        aspectRatio: "9:16"
      },
      {
        id: "reel-3",
        title: "Ofertas Cyber 2x $16.990",
        videoUrl: "/videos/sokobox-1.mp4",
        poster: "/konabil/Konabil-mockup-1080x1080.jpg",
        aspectRatio: "9:16"
      },
      {
        id: "reel-4",
        title: "Ofertas Cyber 2x $16.990",
        videoUrl: "/videos/reels-prodcutos.mp4",
        poster: "/konabil/Konabil-mockup-1080x1080.jpg",
        aspectRatio: "9:16"
      },
      {
        id: "reel-5",
        title: "Ofertas Cyber 2x $16.990",
        videoUrl: "/videos/testi-3.mp4",
        poster: "/konabil/Konabil-mockup-1080x1080.jpg",
        aspectRatio: "9:16"
      }
      

      
    ]
  }
];