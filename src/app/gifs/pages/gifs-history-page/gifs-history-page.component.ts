import {  Component, computed, effect, inject } from '@angular/core';
import { toSignal} from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifListComponent } from "../../components/list-page/gif-list/gif-list.component";
import { GiphyService } from '../../services/GiphyService.service';

@Component({
  selector: 'app-gifs-page',
  imports: [GifListComponent],
  templateUrl: './gifs-history-page.component.html',

})
export default class GifsPageComponent { 

  gifsService = inject(GiphyService);

  historyKey = toSignal(inject(ActivatedRoute).params.pipe(map((resp)=> resp['query'])));
  

  returnGifsHistory = computed(() => {
    const key = this.historyKey();
    if (!key) return [];
    return this.gifsService.getHistory(key);
  });
  
}