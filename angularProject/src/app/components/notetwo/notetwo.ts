import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-notetwo',
  styleUrl: './notetwo.css',
  templateUrl: './notetwo.html',
})
export class Notetwo {

  title: string = 'Note2';
  subTitle: string = 'Note2subtitle'
  noteText: string = ''

  maxTitle = 5;
  maxSubtitle = 15;
  maxText = 500;

  isEditVisible: boolean = true;

  toggleEdit(){
    this.isEditVisible = !this.isEditVisible;
  }
}
