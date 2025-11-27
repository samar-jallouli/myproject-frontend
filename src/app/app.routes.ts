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
import { ListeGenresComponent } from './liste-genres/liste-genres'; // FIX: Use correct component name

export const routes: Routes = [
  { path: "makeups", component: MakeupsComponent },
  { path: "add-makeup", component: AddMakeupComponent, canActivate: [makeupGuard] },
  { path: "update-makeup/:id", component: UpdateMakeupComponent, canActivate: [makeupGuard] },
  { path: "liste-genres", component: ListeGenresComponent }, // FIX: Use correct component name
  { path: "recherche-par-genre", component: RechercheParGenreComponent },
  { path: "recherche-par-nom", component: RechercheParNom },
  { path: "register", component: Register },
  { path: "login", component: Login },
  { path: "app-forbidden", component: Forbidden },
  { path: "", redirectTo: "makeups", pathMatch: "full" }
];