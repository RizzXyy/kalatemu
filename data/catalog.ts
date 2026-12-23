export const WHATSAPP_NUMBER = "62823-1184-0107";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export type CatalogCategory = {
  slug: string;
  label: string;
};

export type CatalogTemplate = {
  slug: string;
  name: string;
  categorySlug: string;
  /** Label gaya yang tampil sebagai badge pada kartu (mis. Floral/Classic/Modern) */
  styleTag: string;
  /** Label kategori tampilan (mis. Wedding Invitation) */
  typeLabel: string;
  price: string;
  packageTier: string;
  thumbnail: string;
  description: string;
  features: string[];
  demoUrl?: string;
};

export const catalogCategories: CatalogCategory[] = [
  { slug: "tema-foto", label: "TEMA FOTO" },
  { slug: "tema-premium", label: "TEMA PREMIUM" },
  { slug: "tanpa-foto", label: "TANPA FOTO" },
  { slug: "non-wedding", label: "NON WEDDING" },
  { slug: "wed-hashtag", label: "WED HASHTAG" },
  { slug: "undangan-jpeg", label: "UNDANGAN JPEG" },
];

export const templates: CatalogTemplate[] = [
  {
    slug: "the-garden-romance",
    name: "The Garden Romance",
    categorySlug: "tema-foto",
    styleTag: "Floral",
    typeLabel: "WEDDING INVITATION",
    price: "180.000",
    packageTier: "Premium",
    thumbnail:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80&auto=format&fit=crop",
    description:
      "Nuansa floral yang hangat dan romantis, cocok untuk menceritakan kisah cinta dengan sentuhan taman yang lembut dan timeless.",
    features: [
      "Foto cover & galeri",
      "Informasi acara lengkap",
      "Google Maps & countdown",
      "Musik latar",
      "RSVP & ucapan tamu",
      "Amplop digital",
    ],
  },
  {
    slug: "eternal-love",
    name: "Eternal Love",
    categorySlug: "tema-foto",
    styleTag: "Classic",
    typeLabel: "WEDDING INVITATION",
    price: "180.000",
    packageTier: "Premium",
    thumbnail:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&q=80&auto=format&fit=crop",
    description:
      "Desain klasik yang elegan dengan komposisi bersih, menghadirkan kesan sakral dan berkelas untuk hari istimewamu.",
    features: [
      "Foto cover & galeri",
      "Informasi acara lengkap",
      "Google Maps & countdown",
      "Musik latar",
      "Love story",
      "RSVP & ucapan tamu",
    ],
  },
  {
    slug: "modern-elegance",
    name: "Modern Elegance",
    categorySlug: "tema-foto",
    styleTag: "Modern",
    typeLabel: "WEDDING INVITATION",
    price: "180.000",
    packageTier: "Premium",
    thumbnail:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900&q=80&auto=format&fit=crop",
    description:
      "Tampilan modern yang minimalis namun berkarakter, memberi ruang pada foto dan cerita agar terasa personal dan berkesan.",
    features: [
      "Foto cover & galeri",
      "Informasi acara lengkap",
      "Google Maps & countdown",
      "Musik latar",
      "RSVP & ucapan tamu",
      "Amplop digital",
    ],
  },
];

export function getCategoryBySlug(slug: string) {
  return catalogCategories.find((c) => c.slug === slug);
}

export function getTemplateBySlug(slug: string) {
  return templates.find((t) => t.slug === slug);
}

export function getTemplatesByCategory(categorySlug: string) {
  return templates.filter((t) => t.categorySlug === categorySlug);
}

export function getCategoryLabel(slug: string) {
  return getCategoryBySlug(slug)?.label ?? slug;
}
