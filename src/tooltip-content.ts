import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
} from '@angular/core';

@Component({
  selector: 'tooltip-content',
  standalone: true,
  template: `
    <div class="tooltip {{ placement }}"
         [style.top.px]="top"
         [style.left.px]="left"
         [class.in]="isIn"
         [class.fade]="isFade"
         role="tooltip">
      <div class="tooltip-arrow"></div>
      <div class="tooltip-inner">
        <ng-content></ng-content>
        {{ content }}
      </div>
    </div>
  `,
})
export class TooltipContent implements AfterViewInit {
  @Input()
  hostElement: HTMLElement;

  @Input()
  content: string;

  @Input()
  placement: 'top' | 'bottom' | 'left' | 'right' = 'bottom';

  @Input()
  animation = true;

  top = -100000;
  left = -100000;
  isIn = false;
  isFade = false;

  constructor(
    private element: ElementRef<HTMLElement>,
    private cdr: ChangeDetectorRef,
  ) {}

  ngAfterViewInit(): void {
    this.show();
    this.cdr.detectChanges();
  }

  show(): void {
    if (!this.hostElement) {
      return;
    }

    const targetEl = this.element.nativeElement.children[0] as HTMLElement | undefined;
    if (!targetEl) {
      return;
    }

    const p = this.positionElements(this.hostElement, targetEl, this.placement);
    this.top = p.top;
    this.left = p.left;
    this.isIn = true;
    if (this.animation) {
      this.isFade = true;
    }
  }

  hide(): void {
    this.top = -100000;
    this.left = -100000;
    this.isIn = true;
    if (this.animation) {
      this.isFade = false;
    }
  }

  private positionElements(
    hostEl: HTMLElement,
    targetEl: HTMLElement,
    positionStr: string,
    appendToBody = false,
  ): { top: number; left: number } {
    const positionStrParts = positionStr.split('-');
    const pos0 = positionStrParts[0];
    const pos1 = positionStrParts[1] || 'center';
    const hostElPos = appendToBody ? this.offset(hostEl) : this.position(hostEl);
    const targetElWidth = targetEl.offsetWidth;
    const targetElHeight = targetEl.offsetHeight;
    const shiftWidth: Record<string, () => number> = {
      center: () => hostElPos.left + hostElPos.width / 2 - targetElWidth / 2,
      left: () => hostElPos.left,
      right: () => hostElPos.left + hostElPos.width,
    };
    const shiftHeight: Record<string, () => number> = {
      center: () => hostElPos.top + hostElPos.height / 2 - targetElHeight / 2,
      top: () => hostElPos.top,
      bottom: () => hostElPos.top + hostElPos.height,
    };

    switch (pos0) {
      case 'right':
        return {
          top: shiftHeight[pos1](),
          left: shiftWidth[pos0](),
        };
      case 'left':
        return {
          top: shiftHeight[pos1](),
          left: hostElPos.left - targetElWidth,
        };
      case 'bottom':
        return {
          top: shiftHeight[pos0](),
          left: shiftWidth[pos1](),
        };
      default:
        return {
          top: hostElPos.top - targetElHeight,
          left: shiftWidth[pos1](),
        };
    }
  }

  private position(nativeEl: HTMLElement): { width: number; height: number; top: number; left: number } {
    let offsetParentBCR = { top: 0, left: 0 };
    const elBCR = this.offset(nativeEl);
    const offsetParentEl = this.parentOffsetEl(nativeEl);
    if (offsetParentEl instanceof HTMLElement) {
      offsetParentBCR = this.offset(offsetParentEl);
      offsetParentBCR.top += offsetParentEl.clientTop - offsetParentEl.scrollTop;
      offsetParentBCR.left += offsetParentEl.clientLeft - offsetParentEl.scrollLeft;
    }

    const boundingClientRect = nativeEl.getBoundingClientRect();
    return {
      width: boundingClientRect.width || nativeEl.offsetWidth,
      height: boundingClientRect.height || nativeEl.offsetHeight,
      top: elBCR.top - offsetParentBCR.top,
      left: elBCR.left - offsetParentBCR.left,
    };
  }

  private offset(nativeEl: HTMLElement): { width: number; height: number; top: number; left: number } {
    const boundingClientRect = nativeEl.getBoundingClientRect();
    return {
      width: boundingClientRect.width || nativeEl.offsetWidth,
      height: boundingClientRect.height || nativeEl.offsetHeight,
      top: boundingClientRect.top + (window.pageYOffset || window.document.documentElement.scrollTop),
      left: boundingClientRect.left + (window.pageXOffset || window.document.documentElement.scrollLeft),
    };
  }

  private getStyle(nativeEl: HTMLElement, cssProp: string): string {
    const withCurrentStyle = nativeEl as HTMLElement & { currentStyle?: Record<string, string> };
    if (withCurrentStyle.currentStyle) {
      return withCurrentStyle.currentStyle[cssProp] ?? '';
    }

    if (window.getComputedStyle) {
      const computed = window.getComputedStyle(nativeEl) as unknown as Record<string, string>;
      return computed[cssProp] ?? '';
    }

    const inline = nativeEl.style as unknown as Record<string, string>;
    return inline[cssProp] ?? '';
  }

  private isStaticPositioned(nativeEl: HTMLElement): boolean {
    return (this.getStyle(nativeEl, 'position') || 'static') === 'static';
  }

  private parentOffsetEl(nativeEl: HTMLElement): HTMLElement | Document {
    let offsetParent: Element | null = nativeEl.offsetParent;
    while (offsetParent instanceof HTMLElement && this.isStaticPositioned(offsetParent)) {
      offsetParent = offsetParent.offsetParent;
    }
    return offsetParent instanceof HTMLElement ? offsetParent : window.document;
  }
}
