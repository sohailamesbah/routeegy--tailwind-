import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Portfolio } from './portfolio/portfolio';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [





{
    path : "" ,
    component: Home, 
    title : "home"

},



{
    path : "about" ,
    component : About,
    title :'about'
    
},


{
    path : "contact" ,
    component : Contact, 
    title : "contact"
},


{
    path : "portfolio" ,
    component : Portfolio,
    title : "portfolio"
},


{
    path : "**" ,
    component : NotFoundComponent,
    title : "404"
},




];
