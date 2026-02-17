import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';


export interface Serie {
  title: string;
  channel: string;
  rating: number;
}


@Injectable({
  providedIn: 'root',
})
export class SeriesService {
  private readonly url = 'https://peticiones.online/api/series';

  constructor(private http: HttpClient) {}
  
getSeries(): Observable<Serie[]> {
  return this.http.get<Serie[]>(this.url);
}

create(payload: {
  title: string;
  channel: string;
  rating: number;
}) {
  return this.http.post<any>(this.url, payload);
}


}
