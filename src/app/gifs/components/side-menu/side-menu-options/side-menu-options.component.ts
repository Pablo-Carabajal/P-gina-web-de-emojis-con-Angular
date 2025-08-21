import {  Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuOption } from '../../../interfaces/menuOption';
import { GiphyService } from 'src/app/gifs/services/GiphyService.service';
  


@Component({
  selector: 'gifs-side-menu-options',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './side-menu-options.component.html'
})
export class GifsSideMenuOptionsComponent { 

  history = inject(GiphyService)
  
  menuOption:MenuOption[] =[{
    icon: 'fa-solid fa-chart-line',
    label: 'Trending',
    sublabel: 'Gifs Populares',
    route: '/dashboard/trending'
  }, {
    icon: 'fa-solid fa-magnifying-glass',
    label: 'Buscador',
    sublabel: 'Buscar Gifs',
    route: '/dashboard/search'
  }]
}
