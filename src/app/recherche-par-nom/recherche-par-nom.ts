import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Makeup } from '../model/makeup.model';
import { MakeupService } from '../services/makeup.service';
import { SearchFilterPipe } from "../search-filter-pipe";
import { Router , RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-recherche-par-nom',
  imports: [RouterLink ,CommonModule, FormsModule, SearchFilterPipe],
  templateUrl: './recherche-par-nom.html',
  styleUrls:[ './rechercheN.css']
})
export class RechercheParNom implements  OnInit{
  nomMakeup!: string;
  allMakeups: Makeup[] = []; // Remove ! and initialize
  makeups: Makeup[] = []; 
  searchTerm!: string;
  IdGenre!: number;

  // FIX: Add proper type annotation for service injection
  constructor(private makeupService: MakeupService, public auth: Auth, private router: Router) {}

  ngOnInit(): void {
    // FIX: Subscribe to the Observable
    this.makeupService.listeMakeups().subscribe({
      next: (data) => {
        this.allMakeups = data;
        this.makeups = data;
      },
      error: (err) => console.error(err)
    });
  }

  supprimerMakeup(makeup: Makeup) { 
    let conf = confirm("Êtes-vous sûr de supprimer ce maquillage ?");
    if (conf) {
      // FIX: Subscribe to the Observable
      this.makeupService.supprimerMakeup(makeup).subscribe({
        next: () => {
          // FIX: Subscribe to the Observable
          this.makeupService.rechercherParGenre(this.IdGenre).subscribe({
            next: (data) => this.makeups = data,
            error: (err) => console.error(err)
          });
        },
        error: (err) => console.error(err)
      });
    }
  }

  onKeyUp(filterText: string) {
    this.makeups = this.allMakeups.filter(item =>
      item.nomMakeup.toLowerCase().includes(filterText.toLowerCase()));
  }
}