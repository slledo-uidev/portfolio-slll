import { Component } from '@angular/core';
import { ExpertiseCardComponent } from '../../molecules/expertise-card/expertise-card';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [ExpertiseCardComponent],
  templateUrl: './about-section.html',
  styleUrl: './about-section.scss',
})
export class AboutSectionComponent {}
