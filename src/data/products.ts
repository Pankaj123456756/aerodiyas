import type { ProductData, ProductId } from '../types';

export const productCategoryName = 'Airfield Ground Lighting (AGL)';
export const productOrder: ProductId[] = ['runway', 'taxiway', 'unidirectional'];

export const products: Record<ProductId, ProductData> = {
  taxiway: {
    id: 'taxiway',
    page: 'taxiway-edge.html',
    catalogueLabel: 'Taxiway Edge Lighting',
    catalogueImage: '/images/taxiway-edge.jpg',
    catalogueImageAlt: 'Yellow elevated omnidirectional taxiway-edge light from the AeroDiyas brochure',
    title: 'LED Taxiway Edge Omnidirectional Elevated Light | AeroDiyas',
    description: 'AeroDiyas LED Taxiway Edge Omnidirectional Elevated Light',
    heroTitle: {
      firstLine: 'LED Taxiway Edge',
      emphasis: 'Omnidirectional Elevated Light'
    },
    heroCopy:
      'Omnidirectional elevated LED lighting for taxiway-edge guidance. Review the product specifications and original technical documentation below.',
    imageAlt: 'LED Taxiway Edge Omnidirectional Elevated Light',
    sourcePdf: '/TAXIWAY%20EDGE%20ELEVATED.pdf',
    heroPdfPage: 1,
    overviewLead:
      'ADPL/TE/E is an elevated LED fixture for omnidirectional taxiway-edge lighting.',
    overview:
      'Use the product-specific specifications, installation references and original datasheet on this page to review its configuration for your application.',
    highlights: [
      { label: 'Model Name', value: 'ADPL/TE/E' },
      { label: 'Application', value: 'Taxiway Edge' },
      { label: 'Fixture Colour', value: 'Blue', hasBlueDot: true },
      { label: 'Ingress', value: 'IP67' }
    ],
    standards: [
      { name: 'ICAO', detail: 'Annex 14, Volume I' },
      { name: 'Engineering Brief', detail: 'No. 67D' },
      { name: 'FAA', detail: 'AC 150/5345-46E' },
      { name: 'DGCA / AAI', detail: 'Compliant for Indian Airports' },
      { name: 'IEC', detail: 'TS 61827' }
    ],
    features: [
      {
        title: 'CCR and AFL compatibility',
        description:
          'Fully compatible with 5-step CCRs and adaptable to CCR and ALCMS/ILCMS systems.'
      },
      {
        title: 'All-weather operation',
        description: 'Designed for ICAO CAT-III all-weather operations.'
      },
      {
        title: 'Direct LED colour',
        description: 'Emits colour directly from LEDs, eliminating external filters.'
      },
      {
        title: 'Omnidirectional lighting',
        description: 'Omnidirectional light type for taxiway edge guidance.'
      },
      {
        title: 'Low-maintenance design',
        description:
          'No optical adjustment is required after LED module or lens replacement.'
      },
      {
        title: 'Infrastructure-ready',
        description: 'Seamlessly integrates with existing AFL infrastructure.'
      },
      {
        title: 'Sturdy aluminium body',
        description: 'Lightweight and sturdy aluminium alloy body.'
      },
      {
        title: 'Monitoring option',
        description: 'Optional Monitoring (FOD) is available.'
      },
      {
        title: 'Rated electrical components',
        description: 'Electrical components rated for minimum 500V / 10A.'
      },
      {
        title: 'Installation hardware',
        description: 'Supplied complete with installation hardware.'
      },
      {
        title: 'Ready to install',
        description: 'Delivered ready to install with accessories and mounting system.'
      },
      {
        title: 'Precise beam alignment',
        description: 'Precise angle adjustment allows accurate beam alignment.'
      }
    ],
    specificationGroups: [
      {
        title: 'Electrical',
        rows: [
          { label: 'Connection', value: 'FAA L-823' },
          { label: 'Emission', value: 'IEC 61000-6-4' },
          { label: 'Power factor', value: '>0.98' },
          { label: 'Frequency', value: '50 / 60 Hz' },
          { label: 'Service life', value: '>50,000 hours' }
        ]
      },
      {
        title: 'Mechanical',
        rows: [
          { label: 'Fixture type', value: 'Elevated LED taxiway light' },
          { label: 'Body material', value: 'Aluminium alloy, corrosion-resistant' },
          { label: 'Lens', value: 'UV and scratch resistant' },
          {
            label: 'Finish',
            value: 'Powder-coated / hard anodized aviation yellow'
          },
          { label: 'Mounting', value: 'FAA L-867 / L-868 base can compatible' },
          { label: 'Net weight', value: '1.2 kg' }
        ]
      },
      {
        title: 'Environment',
        rows: [
          {
            label: 'Operating/storage temperature',
            value: '-55°C to +55°C'
          },
          { label: 'Ingress protection', value: 'IP67' },
          { label: 'Humidity resistance', value: '100% relative humidity' }
        ]
      },
      {
        title: 'Power Consumption',
        rows: [{ label: 'Taxiway Edge', value: '5 VA at 6.6A rated current' }]
      }
    ],
    photometricBadges: [
      { title: 'Average Intensity', detail: 'As per ICAO Annex 14' },
      { title: 'Beam Spread', detail: 'Narrow / Wide as per application' },
      { title: 'Blue', detail: 'ICAO-compliant colour chromaticity' }
    ],
    photometricPage: 3,
    documentPages: { installation: 3, components: 4, ordering: 4 },
    relatedProducts: ['runway', 'unidirectional']
  },
  runway: {
    id: 'runway',
    page: 'runway-edge.html',
    catalogueLabel: 'Runway Edge Lighting',
    catalogueImage: '/images/runway-edge.jpg',
    catalogueImageAlt: 'Yellow elevated bidirectional runway-edge light from the AeroDiyas brochure',
    title: 'LED Runway Edge Bidirectional Elevated Light | AeroDiyas',
    description: 'AeroDiyas LED Runway Edge Bidirectional Elevated Light',
    heroTitle: {
      firstLine: 'LED Runway Edge',
      emphasis: 'Bidirectional Elevated Light'
    },
    heroCopy:
      'Bidirectional elevated LED lighting for runway-edge applications. Review the product configurations and original technical documentation below.',
    imageAlt: 'LED Runway Edge Bidirectional Elevated Light product illustration',
    sourcePdf: '/TDS%20RUNWAY%20EDGE.pdf',
    heroPdfPage: 1,
    overviewLead:
      'ADPL/RB/E is a bidirectional elevated LED runway-edge fixture.',
    overview:
      'The product is shown in White/White, White/Yellow and Red/Yellow configurations for runway-edge and runway-end applications.',
    highlights: [
      { label: 'Model Name', value: 'ADPL/RB/E' },
      { label: 'Application', value: 'Runway Edge' },
      { label: 'Fixture Colours', value: 'WW / WY / RY' },
      { label: 'Ingress', value: 'IP67' }
    ],
    standards: [
      { name: 'ICAO', detail: 'Annex 14, Volume I' },
      { name: 'FAA', detail: 'AC 150/5345-46E' },
      { name: 'DGCA / AAI', detail: 'Compliant for Indian Airports' },
      { name: 'IEC', detail: 'TS 61827' }
    ],
    features: [
      {
        title: 'All-weather reliability',
        description:
          'Designed for ICAO CAT-I/II/III operations, even in extreme environments.'
      },
      {
        title: 'Direct LED colour',
        description: 'Emits precise colour directly from LEDs—no external filters required.'
      },
      {
        title: 'Low-maintenance design',
        description: 'No optical adjustment after LED module or lens replacement.'
      },
      {
        title: 'Seamless integration',
        description: 'Compatible with 5-step CCR and ALCMS/ILCMS systems.'
      }
    ],
    specificationGroups: [
      {
        title: 'Electrical',
        rows: [
          { label: 'Connection', value: 'FAA L-823' },
          { label: 'Emission', value: 'IEC 61000-6-4' },
          { label: 'Power factor', value: '>0.98' },
          { label: 'Frequency', value: '50 / 60 Hz' },
          { label: 'Service life', value: '>50,000 hours' }
        ]
      },
      {
        title: 'Mechanical',
        rows: [
          {
            label: 'Fixture type',
            value: 'Elevated bidirectional LED runway edge light'
          },
          { label: 'Body material', value: 'Corrosion-resistant aluminum' },
          { label: 'Lens', value: 'UV & scratch resistant' },
          { label: 'Finish', value: 'Aviation yellow' },
          { label: 'Net weight', value: '1.2 kg' }
        ]
      },
      {
        title: 'Environment',
        rows: [
          { label: 'Operating temperature', value: '-55°C to +55°C' },
          { label: 'Ingress protection', value: 'IP67' },
          { label: 'Humidity', value: '100% RH' }
        ]
      }
    ],
    photometricBadges: [
      { title: 'ICAO', detail: 'Compliant average intensity' },
      { title: 'White / Yellow / Red', detail: 'Runway edge chromaticity' }
    ],
    photometricPage: 3,
    documentPages: { installation: 3, components: 4, ordering: 4 },
    orderingCodes: [
      { label: 'Type', code: 'RB', meaning: 'Runway Edge' },
      { label: 'Installation', code: 'E', meaning: 'Elevated' },
      { label: 'Colour', code: 'WW', meaning: 'White/White' },
      { label: 'Colour', code: 'WY', meaning: 'White/Yellow' },
      { label: 'Colour', code: 'RY', meaning: 'Red/Yellow' },
      { label: 'Light Source', code: 'LED', meaning: 'LED' },
      { label: 'Operating Current', code: '6.5A', meaning: 'Rated current' }
    ],
    relatedProducts: ['taxiway', 'unidirectional']
  },
  unidirectional: {
    id: 'unidirectional',
    page: 'unidirectional-elevated.html',
    catalogueLabel: 'Runway Unidirectional Lighting',
    catalogueImage: '/images/runway-unidirectional.jpg',
    catalogueImageAlt: 'Yellow elevated unidirectional runway light from the AeroDiyas brochure',
    title: 'LED Runway Unidirectional Elevated Light | AeroDiyas',
    description: 'AeroDiyas LED Runway Unidirectional Elevated Light family',
    heroTitle: {
      firstLine: 'LED Runway',
      emphasis: 'Unidirectional Elevated Light'
    },
    heroCopy:
      'A family of five unidirectional elevated-light models for approach, threshold and runway-end applications.',
    imageAlt: 'LED Runway Unidirectional Elevated Light product illustration',
    sourcePdf: '/TDS-LED-UNIDIRECTIONAL-ELEVATED-APP%2C%20TH%20END.pdf',
    heroPdfPage: 1,
    overviewLead: 'One product family with five documented elevated-light model variants.',
    overview:
      'The brochure identifies five types: approach centreline and crossbar, runway threshold, runway end, threshold wing bars, and approach side row.',
    modelVariants: [
      { code: 'AL', name: 'Approach Centreline and Crossbar' },
      { code: 'TH', name: 'Runway Threshold' },
      { code: 'RE', name: 'Runway End' },
      { code: 'THW', name: 'Threshold Wing Bars' },
      { code: 'ASR', name: 'Approach Side Row' }
    ],
    highlights: [
      { label: 'Model Family', value: 'AL / TH / RE / THW / ASR' },
      { label: 'Application', value: 'Approach, Threshold & Runway End' },
      { label: 'Light Type', value: 'Unidirectional' },
      { label: 'Ingress', value: 'IP67' }
    ],
    standards: [
      { name: 'ICAO', detail: 'Annex 14, Volume I' },
      { name: 'FAA', detail: 'AC 150/5345-46E' },
      { name: 'DGCA / AAI', detail: 'Compliant for Indian Airports' },
      { name: 'IEC', detail: 'TS 61827' }
    ],
    features: [
      {
        title: 'All-weather reliability',
        description:
          'Designed for ICAO CAT-I/II/III operations, even in extreme environments.'
      },
      {
        title: 'Direct LED colour',
        description: 'Emits precise colour directly from LEDs—no external filters required.'
      },
      {
        title: 'Low-maintenance design',
        description: 'No optical adjustment after LED module or lens replacement.'
      },
      {
        title: 'Seamless integration',
        description: 'Compatible with 5-step CCR and ALCMS/ILCMS systems.'
      }
    ],
    specificationGroups: [
      {
        title: 'Electrical',
        rows: [
          { label: 'Connection', value: 'FAA L-823' },
          { label: 'Emission', value: 'IEC 61000-6-4' },
          { label: 'Power factor', value: '>0.98' },
          { label: 'Frequency', value: '50 / 60 Hz' },
          { label: 'Service life', value: '>50,000 hours' }
        ]
      },
      {
        title: 'Mechanical',
        rows: [
          {
            label: 'Fixture type',
            value: 'Elevated unidirectional LED runway light'
          },
          { label: 'Body material', value: 'Corrosion-resistant aluminum' },
          { label: 'Lens', value: 'UV & scratch resistant' },
          { label: 'Finish', value: 'Aviation yellow' },
          {
            label: 'Net weight',
            value: 'Baseplate: 1.8 kg; fixture: 2.2 kg'
          }
        ]
      },
      {
        title: 'Environment',
        rows: [
          { label: 'Operating temperature', value: '-55°C to +55°C' },
          { label: 'Ingress protection', value: 'IP67' },
          { label: 'Humidity', value: '100% RH' }
        ]
      }
    ],
    photometricBadges: [
      { title: 'ICAO', detail: 'Compliant average intensity' },
      { title: 'White / Red / Green', detail: 'Approach and runway chromaticity' }
    ],
    photometricPage: 3,
    documentPages: { installation: 3, components: 4, ordering: 4 },
    relatedProducts: ['taxiway', 'runway']
  }
};

export function isProductId(value: string | undefined): value is ProductId {
  return value === 'taxiway' || value === 'runway' || value === 'unidirectional';
}
