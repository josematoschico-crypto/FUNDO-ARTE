
// Fix: Changed 'Wallet' to 'WALLET' to align with the uppercase convention and fix the Property 'WALLET' does not exist errors in App.tsx
export enum AppTab {
  HOME = 'home',
  MARKETPLACE = 'marketplace',
  TRADING = 'trading',
  WALLET = 'wallet'
}

export interface TechnicalDetails {
  dimensions?: string;
  material?: string;
  provenance?: string;
  catalogNumber?: string;
  condition?: string;
}

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: number;
  imageUrl: string;
  totalValue: number;
  fractionalValue: number;
  ownedFraction: number; // 0 to 1
  insuranceActive: boolean;
  insuranceCompany: string;
  policyNumber: string;
  policyValidity?: string;
  technicalReportUrl: string;
  type: 'Total' | 'Fracionada';
  description: string;
  technicalDetails?: TechnicalDetails;
  tags: string[];
}

export interface Transaction {
  id: string;
  type: 'Compra' | 'Venda' | 'Troca' | 'Saque' | 'Depósito';
  assetName: string;
  amount: number;
  date: string;
  status: 'Concluído' | 'Pendente';
}

export interface UserPortfolio {
  totalValue: number;
  variation: number; // percentage
  cashBalance: number;
}