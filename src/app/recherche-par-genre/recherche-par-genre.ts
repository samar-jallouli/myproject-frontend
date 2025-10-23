import { Component, OnInit } from '@angular/core';
import {Makeup} from '../model/makeup.model';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MakeupService } from '../services/makeup.service';
import { Genre } from '../model/makeup-category.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recherche-par-genre',
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './recherche-par-genre.html',
  styleUrls: ['./recherche.css']
})
export class RechercheParGenreComponent implements OnInit {
  makeups: Makeup [] = [];
  IdGenre!: number;
  genres:Genre[]=[];

  constructor(private makeupService: MakeupService ) { 
    this.genres = makeupService.listeGenres();
    this.makeups = [];
  } 

  onChange(){
    console.log(this.IdGenre);
    this.makeups = this.makeupService.rechercherParGenre(this.IdGenre);
  }

 supprimerMakeup(makeup: Makeup) { 
    let conf = confirm("Êtes-vous sûr ?");
     if (conf){
      this.makeupService.supprimerMakeup(makeup); 
      this.makeups = this.makeupService.rechercherParGenre(this.IdGenre);
     }
 }

ngOnInit(): void {

}

}
