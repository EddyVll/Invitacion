import { Component } from '@angular/core';
import { Hero } from './components/hero/hero';
import { Gallery } from './components/gallery/gallery';
import { INVITATION_DATA } from './data/invitation-data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Hero, Gallery],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  data = INVITATION_DATA;
}
