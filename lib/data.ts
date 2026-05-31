// ============================================================
// Toty Ovos — shared content (PT-AO). Numbers/copy ported from
// the design system UI kit. Currency: Kz 1.500 (point as
// thousands separator). Replace with a CMS / API when available.
// ============================================================

export const WHATSAPP_URL = "https://wa.me/244942761586";
export const PHONE_DISPLAY = "+244 942 761 586";
export const PHONE_TEL = "tel:+244942761586";
export const PHONE = PHONE_DISPLAY;
export const EMAIL = "geral@totyovos.co.ao";

export type NavLink = { href: string; label: string };

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Início" },
  { href: "/produtos", label: "Produtos" },
  { href: "/cotacao", label: "Encomendas B2B" },
  { href: "/cobertura", label: "Cobertura" },
  { href: "/sobre", label: "Sobre nós" },
  { href: "/contacto", label: "Contacto" },
];

export type ProductVariant = "branco" | "vermelho" | "caipira" | "granel";

export type Product = {
  id: string;
  badge: string;
  variant: ProductVariant;
  name: string;
  desc: string;
  sizes: string[];
  price: string;
  unit: string;
  freshTag: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: "branco",
    badge: "Branco",
    variant: "branco",
    name: "Ovos Brancos",
    desc: "Produzidos em granjas certificadas. Gema dourada, casca resistente. Ideais para uso profissional.",
    sizes: ["30 un", "180 un", "360 un"],
    price: "Kz 4.500",
    unit: "/ cx 30un",
    freshTag: true,
  },
  {
    id: "vermelho",
    badge: "Vermelho",
    variant: "vermelho",
    name: "Ovos Vermelhos",
    desc: "Casca vermelha característica, gema intensa. Alta preferência em restauração e hotelaria.",
    sizes: ["30 un", "180 un", "360 un"],
    price: "Kz 5.200",
    unit: "/ cx 30un",
    freshTag: false,
  },
  {
    id: "caipira",
    badge: "Caipira",
    variant: "caipira",
    name: "Ovos Caipiras",
    desc: "Criação ao ar livre. Gema mais laranja, sabor mais intenso. Produto premium diferenciado.",
    sizes: ["30 un", "180 un"],
    price: "Kz 7.800",
    unit: "/ cx 30un",
    freshTag: false,
  },
  {
    id: "granel",
    badge: "Granel",
    variant: "granel",
    name: "Granel B2B",
    desc: "Grades de 180 ou 360 unidades para grandes volumes. Melhor preço por unidade. Ideal para retalho.",
    sizes: ["180 un", "360 un"],
    price: "Kz 26.000",
    unit: "/ grade 180un",
    freshTag: false,
  },
];

export const PRODUCT_FILTERS = [
  "todos",
  "Branco",
  "Vermelho",
  "Caipira",
  "Granel",
] as const;

export type Stat = { num: string; label: string; sub: string };

export const STATS: Stat[] = [
  {
    num: "+500",
    label: "Clientes B2B activos",
    sub: "Restaurantes, hotéis, supermercados",
  },
  {
    num: "21",
    label: "Províncias cobertas",
    sub: "Cobertura nacional completa",
  },
  {
    num: "24h",
    label: "Prazo de entrega",
    sub: "Encomenda hoje, recebe amanhã",
  },
  {
    num: "100%",
    label: "Produtores certificados",
    sub: "Qualidade garantida na origem",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  province: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Trabalhamos com a Toty Ovos há 3 anos. Nunca faltou uma entrega. A qualidade é sempre igual — os nossos clientes notam a diferença.",
    name: "Marta Cardoso",
    role: "Chef Executiva, Hotel Baía",
    initials: "MC",
    province: "Luanda",
  },
  {
    quote:
      "Para um supermercado, a consistência é tudo. Com a Toty Ovos, o stock de ovos nunca nos falha. Já não imagino trabalhar com outro fornecedor.",
    name: "João Afonso",
    role: "Director Comercial, Supermercado Sol",
    initials: "JA",
    province: "Benguela",
  },
  {
    quote:
      "A nossa padaria precisa de ovos frescos todos os dias de manhã cedo. A Toty Ovos entende isso e cumpre. Simples assim.",
    name: "Ana Ferreira",
    role: "Proprietária, Padaria Central",
    initials: "AF",
    province: "Huíla",
  },
];

export type Provincia = {
  nome: string;
  desc: string;
  destaque?: boolean;
  nova?: boolean;
};

export const PROVINCIAS: Provincia[] = [
  { nome: "Luanda", desc: "Capital e sede central. Entrega diária.", destaque: true },
  { nome: "Benguela", desc: "Segunda maior cidade. Hub costeiro.", destaque: true },
  { nome: "Huíla", desc: "Sul de Angola. Lubango e região.", destaque: true },
  { nome: "Huambo", desc: "Planalto Central. Alta procura B2B.", destaque: true },
  { nome: "Cabinda", desc: "Enclave norte. Entregas semanais." },
  { nome: "Bié", desc: "Planalto. Kuito e região." },
  { nome: "Bengo", desc: "Periferia de Luanda. Caxito." },
  { nome: "Malanje", desc: "Norte interior. Entregas regulares." },
  { nome: "Cunene", desc: "Sul extremo. Ondjiva." },
  { nome: "Cuanza Norte", desc: "Centro norte. N'dalatando." },
  { nome: "Cuanza Sul", desc: "Centro. Sumbe e Waku Kungo." },
  { nome: "Lunda Norte", desc: "Nordeste. Dundo e região." },
  { nome: "Lunda Sul", desc: "Nordeste interior. Saurimo." },
  { nome: "Moxico", desc: "Leste. Luena e região." },
  { nome: "Namibe", desc: "Sudoeste costeiro. Moçâmedes." },
  { nome: "Uíge", desc: "Norte interior. Uíge cidade." },
  { nome: "Zaire", desc: "Norte costeiro. M'banza Congo." },
  { nome: "Cuando", desc: "Sudeste. Menongue e região.", nova: true },
  {
    nome: "Cubango",
    desc: "Sudeste interior. Cuangar. (Renomeação de Cuando Cubango).",
  },
  { nome: "Icolo e Bengo", desc: "Periferia de Luanda. Calumbo.", nova: true },
  { nome: "Moxico Leste", desc: "Extremo leste. Cazombo.", nova: true },
];

// Names only — used in footer + form province select.
export const PROVINCIA_NOMES: string[] = PROVINCIAS.map((p) => p.nome);
export const PROVINCIAS_NOVAS = ["Cuando", "Icolo e Bengo", "Moxico Leste"];

export type LotCode = { code: string; nome: string; nova?: boolean };

export const LOT_CODES: LotCode[] = [
  { code: "LDA", nome: "Luanda" },
  { code: "BGL", nome: "Benguela" },
  { code: "HBO", nome: "Huambo" },
  { code: "HLA", nome: "Huíla" },
  { code: "BIE", nome: "Bié" },
  { code: "BNG", nome: "Bengo" },
  { code: "MAL", nome: "Malanje" },
  { code: "CAB", nome: "Cabinda" },
  { code: "CUN", nome: "Cunene" },
  { code: "CNO", nome: "Cuanza Norte" },
  { code: "CSU", nome: "Cuanza Sul" },
  { code: "LNO", nome: "Lunda Norte" },
  { code: "LSU", nome: "Lunda Sul" },
  { code: "MOX", nome: "Moxico" },
  { code: "NAM", nome: "Namibe" },
  { code: "UIG", nome: "Uíge" },
  { code: "ZAI", nome: "Zaire" },
  { code: "CBG", nome: "Cubango" },
  { code: "CDO", nome: "Cuando", nova: true },
  { code: "ICB", nome: "Icolo e Bengo", nova: true },
  { code: "MXL", nome: "Moxico Leste", nova: true },
];

export const PAYMENT_METHODS = [
  "Multicaixa Express",
  "TPA",
  "Transferência bancária",
];

export const BUSINESS_TYPES = [
  "Restaurante",
  "Hotel",
  "Supermercado",
  "Padaria",
  "Retalhista",
  "Outro",
];

export const PRODUCT_OPTIONS = [
  "Ovos Brancos 30un",
  "Ovos Vermelhos 30un",
  "Caipiras 30un",
  "Granel 180un",
  "Granel 360un",
  "Vários produtos",
];
