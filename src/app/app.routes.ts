import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Home } from './components/home/home';
import { Menu } from './components/menu/menu';
import { Cart } from './components/cart/cart';
import { authGuard } from './guards/auth-guard';
import { Order } from './components/order/order';
import { Adminlayouts } from './layouts/adminlayouts/adminlayouts';
import { AdminOrder } from './components/admin-order/admin-order';
import { BlankLayout } from './layouts/blank-layout/blank-layout';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [

  /* Redirect root → home */
  { path:'', redirectTo:'home', pathMatch:'full' },

  /* BlankLayout */
  { 
    path:'', 
    component: BlankLayout,
    children:[
      { path:'home', component: Home},
      { path:'menu/:id', component: Menu },
      { path:'cart', component: Cart, canActivate:[authGuard] },
      { path:'MyOrder', component: Order, canActivate:[authGuard] },
    ]
  },

  /* Login/Register */
  { path:'login', component: Login },
  { path:'register', component: Register },

  /* Admin Layout */
  { 
    path:'admin',
    component: Adminlayouts,
    children:[
      { path:'', redirectTo:'orders', pathMatch:'full' },
      { path:'orders', component: AdminOrder }
    ]
  },

  /* Not Found */
  { path:'**', component: NotFound }

];