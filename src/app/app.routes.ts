import { Routes } from '@angular/router';
import { MakeupsComponent } from './makeups/makeups';
import { AddMakeupComponent } from './add-makeup/add-makeup';
import { UpdateMakeupComponent } from './update-makeup/update-makeup';
import { RechercheParGenreComponent } from './recherche-par-genre/recherche-par-genre';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { Register } from './register/register';
import { Login } from './login/login';
import { Forbidden } from './services/forbidden/forbidden';
import { makeupGuard } from './makeup-guard';



export const routes: Routes = [
    {path: "makeups", component : MakeupsComponent},
    {path: "add-makeup", component : AddMakeupComponent},
    {path: "updateMakeup/:id", component: UpdateMakeupComponent},
    {path: "rechercheParGenre", component : RechercheParGenreComponent},
    {path: "rechercheParNom", component : RechercheParNom},
    {path: 'app-forbidden', component: Forbidden},
    {path:'register', component:Register},
    {path:"login", component: Login},
    {path: "add-makeup", component: AddMakeupComponent, canActivate: [makeupGuard]},
    {path: "", redirectTo: "makeups", pathMatch: "full"}
];
