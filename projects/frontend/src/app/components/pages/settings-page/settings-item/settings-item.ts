import { Component, input } from '@angular/core'

@Component({
  selector: 'liz-settings-item',
  imports: [],
  templateUrl: './settings-item.html',
  styleUrl: './settings-item.scss'
})
export class SettingsItem {
  header = input.required<string>()
}
