export type ProductId = 'taxiway' | 'runway' | 'unidirectional';

export interface ProductHighlight {
  label: string;
  value: string;
  hasBlueDot?: boolean;
}

export interface ProductStandard {
  name: string;
  detail: string;
}

export interface ProductFeature {
  title: string;
  description: string;
}

export interface SpecificationRow {
  label: string;
  value: string;
}

export interface SpecificationGroup {
  title: string;
  rows: SpecificationRow[];
}

export interface PhotometricBadge {
  title: string;
  detail: string;
}

export interface ProductDocumentPages {
  installation?: number;
  components?: number;
  ordering?: number;
}

export interface ProductModelVariant {
  code: string;
  name: string;
}

export interface OrderingCode {
  label: string;
  code: string;
  meaning: string;
}

export interface ProductData {
  id: ProductId;
  page: string;
  catalogueLabel: string;
  catalogueImage: string;
  catalogueImageAlt: string;
  title: string;
  description: string;
  heroTitle: {
    firstLine: string;
    emphasis: string;
  };
  heroCopy: string;
  imageAlt: string;
  sourcePdf: string;
  heroPdfPage?: number;
  overviewLead: string;
  overview: string;
  highlights: ProductHighlight[];
  standards: ProductStandard[];
  features: ProductFeature[];
  specificationGroups: SpecificationGroup[];
  photometricBadges: PhotometricBadge[];
  photometricPage?: number;
  documentPages?: ProductDocumentPages;
  orderingCodes?: OrderingCode[];
  modelVariants?: ProductModelVariant[];
  relatedProducts?: ProductId[];
}
