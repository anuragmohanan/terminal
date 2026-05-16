export type Rating =
  | "AAA"
  | "AA+"
  | "AA"
  | "AA-"
  | "A+"
  | "A"
  | "A-"
  | "BBB+"
  | "BBB"
  | "BBB-"
  | "BB+"
  | "BB";

export type BondType = "CORPORATE" | "PSU" | "NBFC" | "BANK" | "GOVT" | "HFC";

export type IssuerCategory =
  | "TIER1_NBFC"
  | "TIER2_NBFC"
  | "TIER3_NBFC"
  | "PSU_BANK"
  | "PVT_BANK"
  | "SFB"
  | "HFC"
  | "MFI"
  | "CORPORATE"
  | "SOVEREIGN";

export type PaymentFrequency =
  | "MONTHLY"
  | "QUARTERLY"
  | "SEMI_ANNUAL"
  | "ANNUAL"
  | "CUMULATIVE";

export type Platform =
  | "WINT"
  | "INDIABONDS"
  | "GOLDENPI"
  | "BONDSKART"
  | "MULTIPLE";

export type RatingAgency = "CRISIL" | "ICRA" | "CARE" | "INDIA_RATINGS";

export interface Bond {
  id: string;
  isin: string;
  issuer: string;
  issuerCategory: IssuerCategory;
  bondType: BondType;
  rating: Rating;
  ratingAgency: RatingAgency;
  coupon: number;
  ytm: number;
  faceValue: number;
  marketPrice: number;
  minInvestment: number;
  tenureMonths: number;
  maturityDate: string;
  issueDate: string;
  paymentFrequency: PaymentFrequency;
  secured: boolean;
  callable: boolean;
  taxable: boolean;
  platform: Platform;
  liquidityScore: 1 | 2 | 3 | 4 | 5;
  description: string;
  tags: string[];
}

export interface Issuer {
  name: string;
  category: IssuerCategory;
  rating: Rating;
  aum?: number;
  capitalAdequacy?: number;
  grossNPA?: number;
  netNPA?: number;
  promoters: string;
  yearFounded: number;
  listed: boolean;
  notes: string;
}

export interface FDTenure {
  months: number;
  rate: number;
  seniorRate: number;
}

export interface FDRate {
  bank: string;
  tier: "PSU" | "PVT" | "SFB" | "NBFC";
  tenures: FDTenure[];
  dicgcInsured: boolean;
  notes?: string;
}

export interface GSecPoint {
  tenureMonths: number;
  yield: number;
}

export interface DefaultRate {
  rating: Rating;
  oneYear: number;
  threeYear: number;
  fiveYear: number;
}

export type Verdict = "BUY" | "ACCUMULATE" | "HOLD" | "AVOID";
export type Screen = "SCAN" | "BOND" | "COMPARE" | "FDEQ" | "HELP";
