import { Component, OnInit, OnDestroy, ViewEncapsulation, NgZone, ElementRef, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-magnetic-cursor',
  standalone: true,
  imports: [],
  templateUrl: './magnetic-cursor.html',
  styleUrl: './magnetic-cursor.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MagneticCursorComponent implements OnInit, OnDestroy {
  private dotEl!: HTMLElement;
  private ringEl!: HTMLElement;

  constructor(private ngZone: NgZone) {}

  private onMouseMove = (e: MouseEvent): void => {
    const x = e.clientX;
    const y = e.clientY;
    this.dotEl.style.transform  = `translate(${x}px, ${y}px)`;
    this.ringEl.style.transform = `translate(${x}px, ${y}px)`;
  };

  private onMouseOver = (e: MouseEvent): void => {
    const target = e.target as HTMLElement;
    if (target.closest('.magnetic')) {
      this.dotEl.classList.add('magnetic-cursor__dot--expanded');
    }
  };

  private onMouseOut = (e: MouseEvent): void => {
    const target = e.target as HTMLElement;
    if (target.closest('.magnetic')) {
      this.dotEl.classList.remove('magnetic-cursor__dot--expanded');
    }
  };

  ngOnInit(): void {
    this.dotEl  = document.querySelector('.magnetic-cursor__dot')  as HTMLElement;
    this.ringEl = document.querySelector('.magnetic-cursor__ring') as HTMLElement;

    this.ngZone.runOutsideAngular(() => {
      document.addEventListener('mousemove', this.onMouseMove, { passive: true });
      document.addEventListener('mouseover', this.onMouseOver, { passive: true });
      document.addEventListener('mouseout',  this.onMouseOut,  { passive: true });
    });
  }

  ngOnDestroy(): void {
    document.removeEventListener('mousemove', this.onMouseMove);
    document.removeEventListener('mouseover', this.onMouseOver);
    document.removeEventListener('mouseout',  this.onMouseOut);
  }
}
