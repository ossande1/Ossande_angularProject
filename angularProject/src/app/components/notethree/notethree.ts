import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-notethree',
  styleUrl: './notethree.css',
  templateUrl: './notethree.html',
})
export class Notethree {

  title: string = 'Note3';
  subTitle: string = 'Note3subtitle'
  noteText: string = ''

  maxTitle = 5;
  maxSubtitle = 15;
  maxText = 500;

  isEditVisible: boolean = true;

  toggleEdit(){
    this.isEditVisible = !this.isEditVisible;
  }
}
