import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[OnlyNumbers]',
  standalone: true,
})
export class OnlyNumbersDirective {

  constructor(private readonly el: ElementRef<HTMLInputElement>) {}

  @HostListener('input')
  onInput(): void {
    const initial = this.el.nativeElement.value;
    const sanitized = initial.replaceAll(/\D+/g, '');

    if (initial !== sanitized) {
      this.el.nativeElement.value = sanitized;
      this.el.nativeElement.dispatchEvent(new Event('input'));
    }
  }
}
