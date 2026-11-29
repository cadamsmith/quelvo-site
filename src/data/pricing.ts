// Prices from the quelvo repo, docs/business.md. Fixed quotes follow an assessment.
export interface Offer {
  name: string;
  price: string;
  detail: string;
  featured?: boolean;
}

export const offers: Offer[] = [
  {
    name: 'Assessment',
    price: '$1,000',
    detail: 'About a day of work: blockers, risks and a fixed quote. 100% credited toward the migration.',
    featured: true,
  },
  {
    name: 'Small app',
    price: 'from $5,000',
    detail: 'One web project, ASP.NET MVC or Web API.',
  },
  {
    name: 'Medium app',
    price: '$15K–$75K',
    detail: 'EF6, authentication, several projects. Fixed quote after the assessment.',
  },
  {
    name: 'Large app',
    price: 'Quote after assessment',
    detail: 'Web Forms, bigger estates, the hard parts.',
  },
];

export const ongoing: Offer = {
  name: 'Ongoing verification',
  price: '$1K–$3K / month',
  detail: 'The replay suite runs on every deploy, and we keep it up to date.',
};
