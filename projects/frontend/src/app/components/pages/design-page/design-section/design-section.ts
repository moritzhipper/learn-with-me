import { Component, input, TemplateRef, viewChild } from '@angular/core'

@Component({
  imports: [],
  selector: 'liz-design-section',
  template: '<ng-template><ng-content /></ng-template>'
})
export class DesignSection {
  readonly title = input.required<string>()
  readonly content = viewChild.required<TemplateRef<unknown>>(TemplateRef)
}
