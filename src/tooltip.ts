import {
  ComponentRef,
  Directive,
  HostListener,
  Input,
  ViewContainerRef,
} from '@angular/core';
import { TooltipContent } from './tooltip-content';

@Directive({
  selector: '[tooltip]',
  standalone: true,
})
export class Tooltip {
  private tooltip: ComponentRef<TooltipContent> | undefined;
  private visible = false;

  constructor(private viewContainerRef: ViewContainerRef) {}

  @Input('tooltip')
  content: string | TooltipContent;

  @Input()
  tooltipDisabled = false;

  @Input()
  tooltipAnimation = true;

  @Input()
  tooltipPlacement: 'top' | 'bottom' | 'left' | 'right' = 'bottom';

  @HostListener('focusin')
  @HostListener('mouseenter')
  show(): void {
    if (this.tooltipDisabled || this.visible) {
      return;
    }

    this.visible = true;
    if (typeof this.content === 'string') {
      this.tooltip = this.viewContainerRef.createComponent(TooltipContent);
      this.tooltip.instance.hostElement = this.viewContainerRef.element
        .nativeElement as HTMLElement;
      this.tooltip.instance.content = this.content;
      this.tooltip.instance.placement = this.tooltipPlacement;
      this.tooltip.instance.animation = this.tooltipAnimation;
      return;
    }

    const tooltip = this.content;
    tooltip.hostElement = this.viewContainerRef.element.nativeElement as HTMLElement;
    tooltip.placement = this.tooltipPlacement;
    tooltip.animation = this.tooltipAnimation;
    tooltip.show();
  }

  @HostListener('focusout')
  @HostListener('mouseleave')
  hide(): void {
    if (!this.visible) {
      return;
    }

    this.visible = false;
    if (this.tooltip) {
      this.tooltip.destroy();
      this.tooltip = undefined;
    }

    if (this.content instanceof TooltipContent) {
      this.content.hide();
    }
  }
}
