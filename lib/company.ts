const WHATSAPP_BASE_URL = "https://wa.me/62817812561";

export const company = {
  name: "PT Sukma Karya Sejati",
  tagline: "Indonesia Manpower Supplier",
  whatsappBaseUrl: WHATSAPP_BASE_URL,
  whatsappNumber: WHATSAPP_BASE_URL.replace("https://wa.me/", ""),
  officePhone: "021-6194664",
  officePhoneHref: "tel:+62216194664",
  officePhoneSchema: "+62 21 6194664",
  email: "",
  sip3mi: "91201093322550001",
  sip3miIssued: "5 November 2021",
  established: "1996",
  siskop2miProfile:
    "https://siskop2mi.bp2mi.go.id/profil/lembaga/detail/686/p3mi",
  siskop2miHome: "https://siskop2mi.bp2mi.go.id/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ruko+Kalideres+Indah+II+Blok+A+Jl.+Peta+Selatan+Kalideres+Jakarta+Barat+11840",
  address: {
    streetAddress:
      "Jl. Peta Selatan Ruko Kalideres Indah II Blok A No. 7, 8, 9, Kel. Kalideres, Kec. Kalideres",
    addressLocality: "Jakarta Barat",
    addressRegion: "DKI Jakarta",
    postalCode: "11840",
    addressCountry: "ID",
    shortLine:
      "Jl. Peta Selatan Ruko Kalideres Indah II Blok A No. 7, 8, 9, Kel. Kalideres, Kec. Kalideres, Jakarta Barat 11840",
    fullLine:
      "Jl. Peta Selatan Ruko Kalideres Indah II Blok A No. 7, 8, 9, Kel. Kalideres, Kec. Kalideres, Jakarta Barat 11840, DKI Jakarta, Indonesia",
  },
  countries: [
    { name: "Singapore", code: "sg" },
    { name: "Malaysia", code: "my" },
    { name: "Taiwan", code: "tw" },
    { name: "Hong Kong", code: "hk" },
    { name: "Japan", code: "jp" },
    { name: "Croatia", code: "hr" },
    { name: "Bulgaria", code: "bg" },
    { name: "Turkey", code: "tr" },
  ] as const,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${company.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
