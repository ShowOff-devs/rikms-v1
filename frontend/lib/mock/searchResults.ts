export type SearchActionType = 'download' | 'request' | 'view';

export type SearchResult = {
  id: number;
  title: string;
  authors: string[];
  date: string;
  citations: number;
  doi: string;
  openAccess: boolean;
  actionType: SearchActionType;
};

export const searchResults: SearchResult[] = [
  {
    id: 101,
    title: 'A Regional Framework for AI-Assisted Disease Surveillance',
    authors: ['L. Santos', 'M. Rivera', 'P. Dela Cruz'],
    date: 'Jan 2026',
    citations: 34,
    doi: '10.1200/rikms.2026.00101',
    openAccess: true,
    actionType: 'download',
  },
  {
    id: 102,
    title: 'Laboratory Capacity Readiness Across Provincial Institutions',
    authors: ['R. Mendoza', 'J. Aquino'],
    date: 'Dec 2025',
    citations: 19,
    doi: '10.1200/rikms.2025.00418',
    openAccess: true,
    actionType: 'request',
  },
  {
    id: 103,
    title: 'Environmental Monitoring Signals and Public Health Outcomes',
    authors: ['S. Villanueva', 'A. Garcia', 'E. Lim'],
    date: 'Oct 2025',
    citations: 48,
    doi: '10.1200/rikms.2025.00307',
    openAccess: false,
    actionType: 'view',
  },
  {
    id: 104,
    title: 'Data Governance Scorecard for Multi-Agency Knowledge Systems',
    authors: ['K. Navarro', 'T. Ramos'],
    date: 'Aug 2025',
    citations: 12,
    doi: '10.1200/rikms.2025.00276',
    openAccess: true,
    actionType: 'download',
  },
  {
    id: 105,
    title: 'Outcomes of Competency-Based Training in Regional Research Units',
    authors: ['D. Flores', 'B. Reyes', 'H. Tan'],
    date: 'Jun 2025',
    citations: 22,
    doi: '10.1200/rikms.2025.00189',
    openAccess: false,
    actionType: 'request',
  },
  {
    id: 106,
    title: 'Predictive Modeling for Resource Allocation in Health Programs',
    authors: ['G. Lopez', 'C. Bautista'],
    date: 'May 2025',
    citations: 53,
    doi: '10.1200/rikms.2025.00142',
    openAccess: true,
    actionType: 'view',
  },
];
