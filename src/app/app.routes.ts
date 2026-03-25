import { Routes } from '@angular/router';
import { Page1 } from './pages/page1/page1';
import { Page2 } from './pages/page2/page2';
import { Page3 } from './pages/page3/page3';

export const routes: Routes = [
  { path: '', redirectTo: 'page-1', pathMatch: 'full' },
  { path: 'page-1', component: Page1, title: 'Page 1' },
  { path: 'page-2', component: Page2, title: 'Page 2' },
  { path: 'page-3', component: Page3, title: 'Page 3' },
  { path: '**', redirectTo: 'page-1' },
];