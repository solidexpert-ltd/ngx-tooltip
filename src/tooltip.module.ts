import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tooltip } from './tooltip';
import { TooltipContent } from './tooltip-content';

@NgModule({
  imports: [CommonModule, Tooltip, TooltipContent],
  exports: [Tooltip, TooltipContent],
})
export class TooltipModule {}
