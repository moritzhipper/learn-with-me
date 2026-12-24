import { ComponentFixture, TestBed } from '@angular/core/testing'

import { ToastOutlet } from './toast-outlet'

describe('ToastOutlet', () => {
  let component: ToastOutlet
  let fixture: ComponentFixture<ToastOutlet>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastOutlet]
    }).compileComponents()

    fixture = TestBed.createComponent(ToastOutlet)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
