import {  Component, inject,signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GiphyService } from '../../services/GiphyService.service';
import { Gif } from '../../interfaces/gif.interface';
import { GifListComponent } from '../../components/list-page/gif-list/gif-list.component';


@Component({
  selector: 'search-page',
  imports: [RouterOutlet, GifListComponent],
  templateUrl: './search-page.component.html',

})
export default class SearchPageComponent {

  service = inject(GiphyService);

  gifs = signal<Gif[]>([]);



onClickSearch(query:string) {

  this.service.clickSerch(query)

             .subscribe((response) => {
  this.gifs.set(response);
        
                                      });
}
}
