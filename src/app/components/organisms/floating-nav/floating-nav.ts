import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { NavLinkComponent } from '../../molecules/nav-link/nav-link';

@Component({
  selector: 'app-floating-nav',
  standalone: true,
  imports: [NgClass, NavLinkComponent],
  templateUrl: './floating-nav.html',
  styleUrl: './floating-nav.scss',
})
export class FloatingNavComponent {
  isOpen = false;

  toggle(): void {
    this.isOpen = !this.isOpen;
  }

  close(): void {
    this.isOpen = false;
  }
}
