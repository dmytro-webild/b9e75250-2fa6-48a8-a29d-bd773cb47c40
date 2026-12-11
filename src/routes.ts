export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/product/2027-job-ready-kit', label: 'The 2027 Job-Ready Kit', pageFile: 'ProductPage' },
  { path: '/catalog', label: 'Catalog', pageFile: 'ProductPage' },
];
