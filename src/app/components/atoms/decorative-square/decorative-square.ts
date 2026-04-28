import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-decorative-square',
  standalone: true,
  imports: [NgClass],
  templateUrl: './decorative-square.html',
  styleUrl: './decorative-square.scss',
})
export class DecorativeSquareComponent {
  @Input() variant: 'solid-accent' | 'solid-cyan' | 'solid-black' | 'outline-cyan' = 'solid-accent';
  @Input() size: 'sm' | 'md' | 'lg' = 'sm';
}
