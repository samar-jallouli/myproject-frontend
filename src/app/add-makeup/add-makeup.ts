import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Makeup } from '../model/makeup.model';
import { MakeupService } from '../services/makeup.service';
import { Genre } from '../model/makeup-category.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-makeup',
  imports: [FormsModule],
  templateUrl: './add-makeup.html',
})
export class AddMakeupComponent implements OnInit {
  
   newMakeup = new Makeup();

   genres! : Genre[];
    newidGenre! : number;
     newGenre! : Genre;

  constructor(private makeupService: MakeupService,
    private router :Router
  ) { }

   addMakeup(){ // console.log(this.newMakeup); 
    this.newGenre = this.makeupService.consulterGenre(this.newidGenre); 
    this.newMakeup.Genre = this.newGenre;
    this.makeupService.ajouterMakeup(this.newMakeup);
    this.router.navigate(['makeups']); }

  ngOnInit(): void {
    this.genres = this.makeupService.listeGenres();
  }

}
