import { ComponentFixture, TestBed } from '@angular/core/testing'

import { SharedBank } from './shared-bank'

describe('SharedBank', () => {
  let component: SharedBank
  let fixture: ComponentFixture<SharedBank>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedBank]
    }).compileComponents()

    fixture = TestBed.createComponent(SharedBank)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
