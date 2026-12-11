import { Routes } from '@angular/router';
import { StoreFrontLayoutComponent } from './layouts/store-front-layuout/store-front-layout';
import { HomePageComponent } from './pages/home-page/home-page';
import { GenderPageComponent } from './pages/gender-page/gender-page';
import { ProductPageComponent } from './pages/product-page/product-page';
import { NotFoundComponent } from './pages/not-found/not-found';

export const storeFrontRoutes: Routes = [

    {
        path: '',
        component: StoreFrontLayoutComponent,
        children: [
            {
                path: '',
                component: HomePageComponent
            },
            {
                path: 'gender/:gender',
                component: GenderPageComponent,
            },
            {
                path: 'product/:idSlug',
                component: ProductPageComponent
            },
            {
                path: '**',
                component: NotFoundComponent
            }

        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];


export default storeFrontRoutes;