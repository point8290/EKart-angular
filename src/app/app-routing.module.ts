import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ItemListComponent } from './item-list/item-list.component';
import { ItemCardDetailComponent } from './item-card-detail/item-card-detail.component';
import { AuthComponent } from './auth/auth-component';

const routes: Routes = [
  {
    path: 'auth',
    component: AuthComponent,
  },
  {
    path: 'product/:name',
    component: ItemListComponent,
    data: { productId: 'id' },
  },
  {
    path: 'product/:category/:id',
    component: ItemCardDetailComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
