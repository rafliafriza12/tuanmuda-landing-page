import type { Metadata } from "next";

export const siteConfig = {
  name: "Tuan Muda Cafe - Kopi & Kuliner Banda Aceh",
  description:
    "Kafe modern dan nyaman di Banda Aceh dengan beragam kuliner. Tempat ideal untuk nongkrong, kerja, dan bersantai. Kunjungi kami!",
  url: "https://tuanmuda.com",
  locale: "id-ID",
  keywords: [
    // Branding & Lokasi Utama
    "hoco",
    "warkop",
    "klise",
    "smea terdekat",
    "smea",
    "tuan muda cafe",
    "kafe banda aceh",
    "kafe di banda aceh",
    "tempat nongkrong aceh",
    "kuliner banda aceh",
    "banda aceh",
    "aceh",

    // Kategori & Menu
    "kopi aceh",
    "kopi speciality",
    "kopi sanger aceh",
    "kopi arabika gayo",
    "espresso",
    "cappuccino",
    "latte",
    "matcha",
    "non-kopi",
    "minuman segar",
    "makanan berat",
    "makanan ringan",
    "pastry",
    "croissant",
    "kue",
    "dessert",
    "brunch aceh",

    // Suasana & Pengalaman
    "kafe instagramable banda aceh",
    "kafe estetik",
    "spot foto banda aceh",
    "kafe nyaman",
    "kafe cozy",
    "tempat hangout aceh",
    "work from cafe banda aceh",
    "kafe dengan wi-fi",
    "kafe ada colokan listrik",
    "tempat meeting",
    "kafe terdekat dari saya",
    "kafe terdekat di banda aceh",

    // Acara & Layanan
    "tempat ulang tahun",
    "reservasi tempat",
    "booking kafe",
    "gathering",
    "acara komunitas",

    // Target Demografi
    "mahasiswa",
    "tempat belajar",
    "keluarga",
    "turis aceh",

    // Spesifik & Ekor Panjang (Long-tail keywords)
    "kafe kopi sanger",
    "kafe gayo aceh",
    "kuliner enak banda aceh",
    "makan malam banda aceh",
    "kafe buka malam",
    "tempat sarapan di aceh",
    "kafe di pusat kota banda aceh",
    "kafe sekitar masjid raya baiturrahman",
  ],
};

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  icons: {
    icon: [
      { url: "/images/tuanmuda.png", type: "image/png" },
      { url: "/favicon/favicon.ico" },
    ],
    shortcut: "/images/tuanmuda.png",
    apple: [
      { url: "/images/tuanmuda.png", type: "image/png" },
      { url: "/images/tuanmuda.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/images/tuanmuda.png",
        color: "#000000",
      },
    ],
  },
  manifest: "/favicon/site.webmanifest",
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    alternateLocale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/tuanmuda.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/images/tuanmuda.png"],
  },
  other: {
    "google-site-verification": "your-verification-code",
    "msvalidate.01": "your-verification-code",
    "msapplication-TileColor": "#000000",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  appleWebApp: {
    title: siteConfig.name,
    statusBarStyle: "black",
    capable: true,
  },
};
