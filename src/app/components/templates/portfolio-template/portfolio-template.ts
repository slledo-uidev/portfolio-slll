import { Component } from '@angular/core';
import { AnimatedBackgroundComponent } from '../../organisms/animated-background/animated-background';
import { MagneticCursorComponent } from '../../organisms/magnetic-cursor/magnetic-cursor';
import { FloatingNavComponent } from '../../organisms/floating-nav/floating-nav';

@Component({
  selector: 'app-portfolio-template',
  standalone: true,
  imports: [AnimatedBackgroundComponent, MagneticCursorComponent, FloatingNavComponent],
  templateUrl: './portfolio-template.html',
  styleUrl: './portfolio-template.scss',
})
export class PortfolioTemplateComponent {}
