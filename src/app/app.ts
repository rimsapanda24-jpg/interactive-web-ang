import { Component, signal } from '@angular/core';

import {InteractiveComponent} from './interactive/interactive'

@Component({
  selector: 'app-root',
  imports: [ InteractiveComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('popup-app');
}
