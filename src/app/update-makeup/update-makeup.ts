import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Makeup } from '../model/makeup.model';
import { MakeupService } from '../services/makeup.service';
import { Genre } from '../model/makeup-category.model';

@Component({
  selector: 'app-update-makeup',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl:"./update-makeup.html",
  styles: ``
})

export class UpdateMakeupComponent implements OnInit {

 genres! : Genre[];
 updatedGenreId! : number;

updateMakeup() {
//console.log(this.currentMakeup); 
this.makeupService.updateMakeup(this.currentMakeup);
this.router.navigate(['makeups']);
this.currentMakeup.Genre=this.makeupService.consulterGenre(this.updatedGenreId);
}
  currentMakeup = new Makeup();
  constructor(private activatedRoute: ActivatedRoute,
    private router :Router,
    private makeupService: MakeupService) { }
  ngOnInit() { // console.log(this.route.snapshot.params.id); 
    this.currentMakeup = this.makeupService.consulterMakeup(this.activatedRoute.snapshot.params['id']);
    console.log(this.currentMakeup);
    this.genres = this.makeupService.listeGenres();
    this.updatedGenreId=this.currentMakeup.Genre.idGenre;
  }
}


