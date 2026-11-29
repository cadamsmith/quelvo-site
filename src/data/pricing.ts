// Prices from the quelvo repo, docs/business.md. Fixed quotes follow an assessment.
// Medium apps show the floor only; the upper end of business.md's range is internal (decided 2026-11-28).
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
    price: 'from $15,000',
    detail: 'EF6, authentication, several projects. Fixed quote after the assessment.',
  },
  {
    name: 'Large app',
    price: 'Quote after assessment',
    detail: 'Web Forms, bigger estates, the hard parts.',
  },
];
