import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./home/home";
import { Contact } from "./contact/contact";
import { Portfolio } from "./portfolio/portfolio";
import { NavbarComponent } from "./navbar/navbar.component";
import { About } from "./about/about";
import { FooterComponent } from './footer/footer.component';
import { FooterBottomComponent } from './footer-bottom/footer-bottom.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { HeaderComponent } from './shared/header/header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NotFoundComponent , Home, Contact, Portfolio, NavbarComponent, About , FooterComponent , FooterBottomComponent , HeaderComponent ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app1');
}
