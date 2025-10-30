import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';

export const routes: Routes = [

{
    path: "", component: Home
},
{
    path: "home", component: Home
},{
    path: "contact", component: Contact
},
{
    path: "about", component: About
}, 

{
    path: "products", component: Products
},




];
