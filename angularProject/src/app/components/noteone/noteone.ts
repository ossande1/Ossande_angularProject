import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-noteone',
  styleUrl: './noteone.css',
  templateUrl: './noteone.html',
})
export class Noteone {

  title: string = 'Note1';
  subTitle: string = 'Note1subtitle'
  noteText: string = ''

  maxTitle = 5;
  maxSubtitle = 15;
  maxText = 500;

  isEditVisible: boolean = true;

  toggleEdit(){
    this.isEditVisible = !this.isEditVisible;
  }
}
