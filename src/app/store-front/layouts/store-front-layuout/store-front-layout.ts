import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBarComponent } from '../../components/nav-bar/nav-bar';

@Component({
  selector: 'store-front-layout',
  imports: [RouterOutlet, NavBarComponent],
  templateUrl: './store-front-layout.html',
})
export class StoreFrontLayoutComponent {}
