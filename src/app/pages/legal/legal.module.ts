import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

import { LegalComponent } from './legal.component';

// The document (privacy or terms) comes from the parent route's data
const routes: Routes = [
  { path: '', component: LegalComponent }
];

@NgModule({
  declarations: [LegalComponent],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class LegalModule { }
