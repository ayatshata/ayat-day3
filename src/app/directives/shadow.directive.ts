import { Directive, ElementRef, Renderer2, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appShadow]',
  standalone: true,
})
export class ShadowDirective implements OnInit, OnDestroy {
  private mouseEnterHandler!: () => void;
  private mouseLeaveHandler!: () => void;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {

    this.mouseEnterHandler = this.renderer.listen(this.el.nativeElement, 'mouseenter', () => {
      this.renderer.addClass(this.el.nativeElement, 'shadow-lg');
    });

    this.mouseLeaveHandler = this.renderer.listen(this.el.nativeElement, 'mouseleave', () => {
      this.renderer.removeClass(this.el.nativeElement, 'shadow-lg');
    });
  }

  ngOnDestroy() {
 
    if (this.mouseEnterHandler) this.mouseEnterHandler();
    if (this.mouseLeaveHandler) this.mouseLeaveHandler();
  }
}
