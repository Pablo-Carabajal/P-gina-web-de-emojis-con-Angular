
import type{ GiphyItem } from '../ghiphyInterface';
import type{ Gif } from '../gif.interface';

export class GifMapper {


  static GiphyItemToGif(item: GiphyItem): Gif {
    // Implement the mapping logic here
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url,
    };
  }

  static  mapGiphyResponseToGifs(response: GiphyItem[]): Gif[] {
    return response.map(item => this.GiphyItemToGif(item));
  }

}
