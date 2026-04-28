import { Component, Input } from '@angular/core';
import { SectionLabelComponent } from '../../atoms/section-label/section-label';

@Component({
  selector: 'app-expertise-card',
  standalone: true,
  imports: [SectionLabelComponent],
  templateUrl: './expertise-card.html',
  styleUrl: './expertise-card.scss',
})
export class ExpertiseCardComponent {
  @Input() label = '';
  @Input() title = '';
  @Input() description = '';
}
