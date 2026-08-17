export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  benefits: string[];
  tag?: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  businessType: string;
  category: 'whatsapp' | 'direct' | 'audio' | 'case';
  rating: number;
  highlight: string;
  content: string;
  date: string;
  avatarUrl?: string;
  savedAmount?: string;
  audioDuration?: string;
  verified?: boolean;
}

export interface TaxSimulationResult {
  monthlyRevenue: number;
  simplesTax: number;
  presumidoTax: number;
  optimizedTax: number;
  annualSavings: number;
  bestRegime: string;
  explanation: string;
}

export interface DiagnosticAnswer {
  companyType: string;
  revenueRange: string;
  biggestPain: string;
  contactName: string;
  contactPhone: string;
}
