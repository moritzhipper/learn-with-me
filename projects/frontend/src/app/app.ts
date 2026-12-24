import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { ModalOutlet } from './components/shared/forms/modal-outlet/modal-outlet'
import { NavbarNew } from './components/shared/navbar-new/navbar-new'
import { ToastOutlet } from './components/shared/toast-outlet/toast-outlet'

@Component({
  selector: 'liz-root',
  imports: [RouterOutlet, ToastOutlet, ModalOutlet, NavbarNew],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
