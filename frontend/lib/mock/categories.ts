export type Category = {
  id: number;
  name: string;
  description: string;
  slug: string;
};

export const categories: Category[] = [
  {
    id: 1,
    name: 'Laboratory Science',
    description: 'Diagnostics, instrumentation, and evidence-based advancements in laboratory practice.',
    slug: 'laboratory-science',
  },
  {
    id: 2,
    name: 'Artificial Intelligence',
    description: 'Machine learning applications for prediction, automation, and decision support systems.',
    slug: 'artificial-intelligence',
  },
  {
    id: 3,
    name: 'Public Health Systems',
    description: 'Regional healthcare delivery, epidemiology trends, and policy-driven interventions.',
    slug: 'public-health-systems',
  },
  {
    id: 4,
    name: 'Environmental Monitoring',
    description: 'Research on climate indicators, environmental quality, and sustainability tracking.',
    slug: 'environmental-monitoring',
  },
  {
    id: 5,
    name: 'Data Governance',
    description: 'Standards and frameworks to improve data quality, compliance, and interoperability.',
    slug: 'data-governance',
  },
  {
    id: 6,
    name: 'Education & Training',
    description: 'Knowledge transfer, institutional capacity building, and impact-driven learning models.',
    slug: 'education-training',
  },
];
