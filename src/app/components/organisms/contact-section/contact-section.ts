import { Component } from '@angular/core';
import { ContactInfoItemComponent } from '../../molecules/contact-info-item/contact-info-item';
import { SectionLabelComponent } from '../../atoms/section-label/section-label';
import { ColorAccentBlockComponent } from '../../atoms/color-accent-block/color-accent-block';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [ContactInfoItemComponent, SectionLabelComponent, ColorAccentBlockComponent],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
})
export class ContactSectionComponent {}
