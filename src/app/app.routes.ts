import { Routes } from '@angular/router';
import { HomeComponent, CatalogComponent, ProductComponent, WishlistComponent, CheckoutComponent, AboutComponent } from './pages';

export const routes: Routes = [
 { path: '', component: HomeComponent, title: 'MineShop — главная' },
 { path: 'catalog', component: CatalogComponent, title: 'Каталог — MineShop' },
 { path: 'product/:id', component: ProductComponent, title: 'Товар — MineShop' },
 { path: 'wishlist', component: WishlistComponent, title: 'Избранное — MineShop' },
 { path: 'checkout', component: CheckoutComponent, title: 'Оформление заказа — MineShop' },
 { path: 'about', component: AboutComponent, title: 'О нас — MineShop' },
 { path: 'cart', redirectTo: 'wishlist', pathMatch: 'full' },
 { path: '**', redirectTo: '' }
];
