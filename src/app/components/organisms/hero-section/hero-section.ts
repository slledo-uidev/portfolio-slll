import { Component, HostListener } from '@angular/core';
import { ScrollIndicatorComponent } from '../../atoms/scroll-indicator/scroll-indicator';
import { DecorativeSquareComponent } from '../../atoms/decorative-square/decorative-square';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [ScrollIndicatorComponent, DecorativeSquareComponent],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSectionComponent {
  scrollY = 0;

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrollY = window.scrollY;
  }

  get parallaxTransform(): string {
    return `translateY(${this.scrollY * 0.5}px)`;
  }
}
