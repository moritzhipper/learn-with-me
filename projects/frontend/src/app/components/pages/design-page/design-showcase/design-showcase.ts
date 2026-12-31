import { NgTemplateOutlet } from '@angular/common'
import { Component, contentChildren, input } from '@angular/core'
import { DesignSection } from '../design-section/design-section'

@Component({
  imports: [NgTemplateOutlet],
  selector: 'liz-design-showcase',
  styleUrl: './design-showcase.scss',
  templateUrl: './design-showcase.html'
})
export class DesignShowcase {
  readonly title = input.required<string>()
  sections = contentChildren(DesignSection)
}
