import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {CvDashboardComponent} from './cv-dashboard/cv-dashboard.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CvDashboardComponent],
  templateUrl: './app.component.html',
  standalone: true,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'formation-ui';
}
