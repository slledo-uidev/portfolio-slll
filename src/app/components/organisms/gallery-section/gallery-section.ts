import { Component } from '@angular/core';
import { GalleryCardComponent, GalleryItem } from '../../molecules/gallery-card/gallery-card';

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1542327534-59a1fe8daf73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'SUPREME CULTURE',
    category: 'FASHION',
    size: 'xlarge',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1585843736857-bd7438e55c67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'SNEAKER OBSESSION',
    category: 'FOOTWEAR',
    size: 'medium',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1551556069-fc1286052053?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'STREET ESSENCE',
    category: 'LIFESTYLE',
    size: 'large',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1451522977452-041601b22181?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'URBAN SILHOUETTE',
    category: 'ARCHITECTURE',
    size: 'small',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1590330297626-d7aff25a0431?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'CONCRETE DREAMS',
    category: 'EDITORIAL',
    size: 'large',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1771446489790-0c57c77d3fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'COLORWAY',
    category: 'DETAIL',
    size: 'medium',
  },
];

@Component({
  selector: 'app-gallery-section',
  standalone: true,
  imports: [GalleryCardComponent],
  templateUrl: './gallery-section.html',
  styleUrl: './gallery-section.scss',
})
export class GallerySectionComponent {
  readonly galleryItems = GALLERY_ITEMS;
}
