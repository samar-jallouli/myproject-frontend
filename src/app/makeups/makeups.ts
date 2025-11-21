import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Makeup } from '../model/makeup.model';
import { MakeupService } from '../services/makeup.service';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-makeups',
  imports: [CommonModule,RouterLink],
  templateUrl:'./makeups.html',
  styleUrls: ['./makeups.css']
  
})
export class MakeupsComponent implements OnInit { 
  makeups : Makeup []=[]; 


  constructor(private MakeupService: MakeupService,
    public auth: Auth
   )
   { this.makeups = MakeupService.listeMakeups(); }

      supprimerMakeup(makeup: Makeup) { 
    let conf = confirm("Êtes-vous sûr de supprimer ce maquillage ?");
     if (conf)
     this.MakeupService.supprimerMakeup(makeup); }



  ngOnInit(): void {

  }
}
