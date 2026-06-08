import { Component } from '@angular/core';

@Component({
  selector: 'app-interactive',
  templateUrl: './interactive.html',
  styleUrls: ['./interactive.css']
})
export class InteractiveComponent {

  showMessage = false;

  displayText() {
    this.showMessage = true;
  }
}