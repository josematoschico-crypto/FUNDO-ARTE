
import { Artwork, Transaction } from './types';

export const MOCK_ARTS: Artwork[] = [
  {
    id: '1',
    title: 'Urna em Imbuia Maciça',
    artist: 'Ricardo Van Steen',
    year: 2015,
    imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2069&auto=format&fit=crop',
    totalValue: 50000,
    fractionalValue: 500,
    ownedFraction: 1.0,
    insuranceActive: true,
    insuranceCompany: 'Tokio Marine Seguradora S.A.',
    policyNumber: '710 183821',
    policyValidity: '19/04/2025 - 19/04/2026',
    technicalReportUrl: 'https://www.tokiomarine.com.br/',
    type: 'Total',
    description: 'Urna em imbuia maciça, com sete gavetas secretas contendo documentos fotográficos. Peso 26kg.',
    technicalDetails: {
      dimensions: '28 x 68 x 44 cm',
      material: 'Imbuia maciça e composição fotográfica',
      provenance: 'Camburi, SP',
      catalogNumber: 'ANEXO I - TOKIO',
      condition: 'Excelente'
    },
    tags: ['Total', 'Escultura', 'Arte Contemporânea']
  },
  {
    id: '2',
    title: 'Sem Título (Abstrato)',
    artist: 'Loio-Pérsio',
    year: 1991,
    imageUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=1976&auto=format&fit=crop',
    totalValue: 60000,
    fractionalValue: 600,
    ownedFraction: 0.15,
    insuranceActive: true,
    insuranceCompany: 'Tokio Marine (via Galeria Mapa)',
    policyNumber: '710-MAPA-001',
    policyValidity: 'Vigente',
    technicalReportUrl: 'https://galeriamapa.art.br/',
    type: 'Fracionada',
    description: 'Têmpera com Acrílica sobre tela. Obra integrante do acervo Mapa Galeria de Artes.',
    technicalDetails: {
      dimensions: '135 x 135 cm',
      material: 'Tempera with Acrylic on Canvas',
      provenance: 'Mapa Galeria de Artes Ltda',
      catalogNumber: 'Invoice 29/08/2025',
      condition: 'Certificada'
    },
    tags: ['Fracionada', 'Pintura', 'Arte Contemporânea']
  },
  {
    id: '3',
    title: 'Desenho - Pasta 28',
    artist: 'Loio-Pérsio',
    year: 1960,
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop',
    totalValue: 12000,
    fractionalValue: 120,
    ownedFraction: 0,
    insuranceActive: true,
    insuranceCompany: 'Allianz Art',
    policyNumber: 'ALZ-PASTA28',
    technicalReportUrl: '#',
    type: 'Fracionada',
    description: 'Ficha Catalográfica NÚMERO 1. Grafite sobre cartão de alta gramatura.',
    technicalDetails: {
      dimensions: '22,5 x 31,3 cm',
      material: 'Grafite sobre cartão',
      provenance: 'Coleção Mapa',
      catalogNumber: 'Pasta 28 - Nº 1',
      condition: 'Sem assinatura'
    },
    tags: ['Fracionada', 'Desenho']
  },
  {
    id: '4',
    title: 'Reis Magos',
    artist: 'Loio-Pérsio',
    year: 1991,
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1945&auto=format&fit=crop',
    totalValue: 60000,
    fractionalValue: 1200,
    ownedFraction: 0.05,
    insuranceActive: true,
    insuranceCompany: 'Tokio Marine',
    policyNumber: '710-MAPA-002',
    technicalReportUrl: 'https://galeriamapa.art.br/',
    type: 'Fracionada',
    description: 'Têmpera com acrílica sobre tela, obra histórica de 1991.',
    technicalDetails: {
      dimensions: '73 x 82 cm',
      material: 'Tempera with Acrylic on Canvas',
      provenance: 'Mapa Galeria de Artes Ltda',
      catalogNumber: 'Invoice 29/08/2025',
      condition: 'Certificada'
    },
    tags: ['Fracionada', 'Pintura', 'Arte Contemporânea']
  },
  {
    id: '5',
    title: 'Losangos',
    artist: 'Hercules Barsotti',
    year: 1970,
    imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop',
    totalValue: 95000,
    fractionalValue: 950,
    ownedFraction: 0,
    insuranceActive: true,
    insuranceCompany: 'Tokio Marine',
    policyNumber: '710-BARSOTTI-70',
    technicalReportUrl: '#',
    type: 'Fracionada',
    description: 'Exploração geométrica precisa, típica do rigor formal de Barsotti no movimento concreto.',
    technicalDetails: {
      dimensions: '60 x 60 cm',
      material: 'Óleo sobre tela',
      provenance: 'Acervo Fundo de Arte',
      catalogNumber: 'HB-70-01',
      condition: 'Perfeito estado'
    },
    tags: ['Fracionada', 'Concretismo', 'Geométrico']
  },
  {
    id: '6',
    title: 'Bambus',
    artist: 'Ione Saldanha',
    year: 1968,
    imageUrl: 'https://images.unsplash.com/photo-1579541814924-49fef17c5be5?q=80&w=1935&auto=format&fit=crop',
    totalValue: 110000,
    fractionalValue: 1100,
    ownedFraction: 0,
    insuranceActive: true,
    insuranceCompany: 'Allianz Art',
    policyNumber: 'ALZ-IONE-68',
    technicalReportUrl: '#',
    type: 'Fracionada',
    description: 'Pintura sobre ripas de bambu, integrando cor e suporte tridimensional de forma inovadora.',
    technicalDetails: {
      dimensions: '180 x 15 cm (cada unidade)',
      material: 'Tinta acrílica sobre bambu',
      provenance: 'Coleção Privada SP',
      catalogNumber: 'IS-BAM-68',
      condition: 'Conservação Preventiva'
    },
    tags: ['Fracionada', 'Instalação', 'Abstracionismo']
  },
  {
    id: '7',
    title: 'Objeto Ativo',
    artist: 'Willys de Castro',
    year: 1961,
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop',
    totalValue: 320000,
    fractionalValue: 3200,
    ownedFraction: 0,
    insuranceActive: true,
    insuranceCompany: 'Tokio Marine',
    policyNumber: '710-WILLYS-61',
    technicalReportUrl: '#',
    type: 'Fracionada',
    description: 'Obra fundamental do neoconcretismo, desafiando a percepção visual do espectador.',
    technicalDetails: {
      dimensions: '100 x 5 x 5 cm',
      material: 'Têmpera sobre madeira',
      provenance: 'Galeria Almeida e Dale',
      catalogNumber: 'WC-OA-61',
      condition: 'Certificado de Autenticidade'
    },
    tags: ['Fracionada', 'Neoconcretismo', 'Escultura']
  },
  {
    id: '8',
    title: 'Figura',
    artist: 'Milton Dacosta',
    year: 1958,
    imageUrl: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=2038&auto=format&fit=crop',
    totalValue: 120000,
    fractionalValue: 1200,
    ownedFraction: 0,
    insuranceActive: true,
    insuranceCompany: 'Tokio Marine Seguradora S.A.',
    policyNumber: '710-DACOSTA-58',
    technicalReportUrl: '#',
    type: 'Fracionada',
    description: 'Óleo sobre tela representando a delicadeza e o rigor formal de Dacosta.',
    technicalDetails: {
      dimensions: '40 x 30 cm',
      material: 'Óleo sobre tela',
      provenance: 'Coleção Particular Rio de Janeiro',
      catalogNumber: 'MD-FIG-58',
      condition: 'Restaurada em 2012'
    },
    tags: ['Fracionada', 'Pintura', 'Modernismo']
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    type: 'Compra',
    assetName: 'Urna Imbuia (100%)',
    amount: 50000,
    date: '2025-09-05',
    status: 'Concluído'
  },
  {
    id: 't2',
    type: 'Compra',
    assetName: 'Sem Título - Loio (15%)',
    amount: 9000,
    date: '2025-08-29',
    status: 'Concluído'
  }
];
