import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { SectionLabelComponent } from '../../atoms/section-label/section-label';

export interface GalleryItem {
  id: number;
  image: string;
  title: string;
  category: string;
  size: 'small' | 'medium' | 'large' | 'xlarge';
}

@Component({
  selector: 'app-gallery-card',
  standalone: true,
  imports: [NgClass, SectionLabelComponent],
  templateUrl: './gallery-card.html',
  styleUrl: './gallery-card.scss',
})
export class GalleryCardComponent {
  @Input() item!: GalleryItem;
  isHovered = false;

  onHover(state: boolean): void {
    this.isHovered = state;
  }
}
