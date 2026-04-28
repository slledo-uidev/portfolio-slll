import { Component } from '@angular/core';
import { PortfolioTemplateComponent } from '../../components/templates/portfolio-template/portfolio-template';
import { HeroSectionComponent } from '../../components/organisms/hero-section/hero-section';
import { GallerySectionComponent } from '../../components/organisms/gallery-section/gallery-section';
import { AboutSectionComponent } from '../../components/organisms/about-section/about-section';
import { ContactSectionComponent } from '../../components/organisms/contact-section/contact-section';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    PortfolioTemplateComponent,
    HeroSectionComponent,
    GallerySectionComponent,
    AboutSectionComponent,
    ContactSectionComponent,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {}
