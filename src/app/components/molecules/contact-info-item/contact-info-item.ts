import { Component, Input } from '@angular/core';
import { SectionLabelComponent } from '../../atoms/section-label/section-label';

@Component({
  selector: 'app-contact-info-item',
  standalone: true,
  imports: [SectionLabelComponent],
  templateUrl: './contact-info-item.html',
  styleUrl: './contact-info-item.scss',
})
export class ContactInfoItemComponent {
  @Input() labelText = '';
  @Input() linkText = '';
  @Input() href = '';
}
