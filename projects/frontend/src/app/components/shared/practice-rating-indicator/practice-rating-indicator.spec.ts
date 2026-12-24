import { ComponentFixture, TestBed } from '@angular/core/testing'

import { PracticeRatingIndicator } from './practice-rating-indicator'

describe('PracticeRatingIndicator', () => {
  let component: PracticeRatingIndicator
  let fixture: ComponentFixture<PracticeRatingIndicator>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PracticeRatingIndicator]
    }).compileComponents()

    fixture = TestBed.createComponent(PracticeRatingIndicator)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
