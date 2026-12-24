import { ComponentFixture, TestBed } from '@angular/core/testing'

import { Learnable } from './learnable'

describe('Learnable', () => {
  let component: Learnable
  let fixture: ComponentFixture<Learnable>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Learnable]
    }).compileComponents()

    fixture = TestBed.createComponent(Learnable)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
