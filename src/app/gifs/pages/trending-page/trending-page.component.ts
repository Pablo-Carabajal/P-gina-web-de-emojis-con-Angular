import {  Component, ElementRef, inject, viewChild} from '@angular/core';

import { GiphyService } from '../../services/GiphyService.service';


@Component({
  selector: 'trending-page',
  imports: [],
  templateUrl: './trending-page.component.html',
  
})
export default class TrendingPageComponent { 
  
  gifsService = inject(GiphyService);

  scrollDivRef = viewChild<ElementRef>('scrollDiv');

  onScroll(event:Event) {
    
    const scrollDiv = this.scrollDivRef()?.nativeElement;
    console.log(scrollDiv)
  }
  
}
