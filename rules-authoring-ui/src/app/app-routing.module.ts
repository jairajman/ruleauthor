import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RuleBuilderComponent } from './components/rule-builder/rule-builder.component';

const routes: Routes = [
  { path: '', component: RuleBuilderComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
