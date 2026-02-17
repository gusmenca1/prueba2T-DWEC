import { Component } from '@angular/core';
import { SeriesService, Serie } from '../../services/series';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
 
})
export class HomeComponent {

  series$: Observable<Serie[]>;

  constructor(private seriesService: SeriesService) {
    this.series$ = this.seriesService.getSeries();
  }
}
