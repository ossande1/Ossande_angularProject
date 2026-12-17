import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-notefour',
  styleUrl: './notefour.css',
  templateUrl: './notefour.html',
})
export class Notefour {

  title: string = 'Note4';
  subTitle: string = 'Note4subtitle'
  noteText: string = ''

  maxTitle = 5;
  maxSubtitle = 15;
  maxText = 500;

  isEditVisible: boolean = true;

  toggleEdit(){
    this.isEditVisible = !this.isEditVisible;
  }
}

