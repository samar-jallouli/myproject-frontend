import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Makeup } from '../model/makeup.model';
import { MakeupService } from '../services/makeup.service';
import { Genre } from '../model/makeup-category.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-makeup',
  standalone: true,            
  imports: [CommonModule, FormsModule],
  templateUrl: './add-makeup.html',
})
export class AddMakeupComponent implements OnInit {
  newMakeup = new Makeup();
  genres!: Genre[];
  newidGenre!: number;
  newGenre!: Genre;

  constructor(private makeupService: MakeupService, private router: Router) {}

  ngOnInit(): void {
    this.genres = this.makeupService.listeGenres();
  }

  addMakeup(): void {
    if (!this.newidGenre) return;
    this.newGenre = this.makeupService.consulterGenre(this.newidGenre);
    this.newMakeup.Genre = this.newGenre;
    this.makeupService.ajouterMakeup(this.newMakeup);
    this.router.navigate(['makeups']);
  }
}
