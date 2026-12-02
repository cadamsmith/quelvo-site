// Drives the build strip at the top of the page. Flip a section to "shipped" when it goes live.
export type SectionStatus = 'shipped' | 'queued';

export interface Section {
  id: string;
  label: string;
  status: SectionStatus;
}

export const siteVersion = 'v0.1';

export const sections: Section[] = [
  { id: 'hero', label: 'hero', status: 'shipped' },
  { id: 'problem', label: 'problem', status: 'shipped' },
  { id: 'how-it-works', label: 'how-it-works', status: 'shipped' },
  { id: 'compare', label: 'vs-ai-tools', status: 'shipped' },
  { id: 'report', label: 'sample-report', status: 'shipped' },
  { id: 'case-studies', label: 'case-studies', status: 'shipped' },
  { id: 'scanner', label: 'blocker-scanner', status: 'shipped' },
  { id: 'pricing', label: 'pricing', status: 'shipped' },
];
