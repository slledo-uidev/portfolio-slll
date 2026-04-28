import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-section-label',
  standalone: true,
  imports: [NgClass],
  templateUrl: './section-label.html',
  styleUrl: './section-label.scss',
})
export class SectionLabelComponent {
  @Input() text = '';
  @Input() color: 'default' | 'cyan' | 'white' = 'default';
}
