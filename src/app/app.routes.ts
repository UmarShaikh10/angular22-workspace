import { RouterOutlet, Routes } from '@angular/router';
import { AdminPage } from './components/admin-page/admin-page';
import { UserPage } from './components/user-page/user-page';
import { DataBinding } from './components/data-binding/data-binding';
import { DirectiveControlFlow } from './components/directive-control-flow/directive-control-flow';
import { DynamicCss } from './components/dynamic-css/dynamic-css';
import { BatchMaster } from './components/batch-master/batch-master';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'directive-control-flow',
    pathMatch: 'full',
  },
  {
    path: 'admin',
    component: AdminPage,
  },
  {
    path: 'user-page',
    component: UserPage,
  },
  {
    path: 'data-binding',
    component: DataBinding,
  },
  {
    path: 'directive-control-flow',
    component: DirectiveControlFlow,
  },
  {
    path: 'dynamic-css',
    component: DynamicCss,
  },
  {
    path: 'batch-master',
    component: BatchMaster,
  },
];
