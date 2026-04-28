import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-nav-link',
  standalone: true,
  imports: [],
  templateUrl: './nav-link.html',
  styleUrl: './nav-link.scss',
})
export class NavLinkComponent {
  @Input() href = '';
  @Input() label = '';
  @Output() clicked = new EventEmitter<void>();
}
