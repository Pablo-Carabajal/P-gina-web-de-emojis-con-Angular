import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';

import { GifMapper } from '../interfaces/mapper/gif.mapper';
import { Gif } from '../interfaces/gif.interface';
import { environment } from '@env/environment.development';
import { GhiphyResponse} from '../interfaces/ghiphyInterface';
import { map, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GiphyService {

  private http = inject(HttpClient);


//señales utilizadas para los gifs en general
  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoanding = signal(true);


//señales utilizadas para el historial
  trendingHistory = signal<Record<string, Gif[]>>({});
  searchHistoryKey = computed(() => Object.keys(this.trendingHistory()));

  // Efecto para guardar el historial en localStorage
  saveLocalStorage = effect(() => {
    localStorage.setItem('history', JSON.stringify(this.trendingHistory()));
  })

  //señal computada para modificar los div de 3 en 3 para la visualización del trending-page
  trendingGifsByThree = computed<Gif[][]>(() => {
    
    const group = [];
    for (let i = 0; i < this.trendingGifs().length; i += 3) {
      group.push(this.trendingGifs().slice(i, i + 3));
    }
    console.log(group);
    return group;

  })
  

  constructor() {
    this.loadTrendingGifs();
    const saved = localStorage.getItem('history');
     if (saved) {
    this.trendingHistory.set(JSON.parse(saved));
  } else {
    this.loadTrendingGifs(); 
  }
    
  }

  loadTrendingGifs() {
    this.http.get<GhiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
      params: {
        api_key: environment.giphyApiKey,
        limit: 12,
      },
    }).subscribe((response) => {
      const gifs = GifMapper.mapGiphyResponseToGifs(response.data);
      this.trendingGifs.set(gifs);
      this.trendingGifsLoanding.set(false);
      console.log(gifs);
    });
  }

  clickSerch(query: string): Observable<Gif[]> {
    return this.http.get<GhiphyResponse>(`${environment.giphyUrl}/gifs/search`, {
      params: {
        api_key: environment.giphyApiKey,
        limit: 12,
        q: query,
      },
    }).pipe(
      map(({ data }) => GifMapper.mapGiphyResponseToGifs(data)),
      tap((gifs: Gif[]) => {
        this.trendingHistory.update((history) => ({
          ...history,
          [query.toLowerCase()]: gifs,
        }));
      })
    );
  }

  getHistory(query: string): Gif[] {
    const history = this.trendingHistory()[query];
    if (!history) {
      console.log("No hay resultado");
      return [];
    }else{
     
      return history;
    }
    }
    
}

 

