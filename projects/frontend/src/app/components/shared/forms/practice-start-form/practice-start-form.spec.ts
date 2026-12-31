import { ComponentFixture, TestBed } from '@angular/core/testing'

import { PracticeStartForm } from './practice-start-form'

describe('PracticeStartForm', () => {
  let component: PracticeStartForm
  let fixture: ComponentFixture<PracticeStartForm>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PracticeStartForm]
    }).compileComponents()

    fixture = TestBed.createComponent(PracticeStartForm)
    component = fixture.componentInstance
    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
