import { ComponentFixture, TestBed } from '@angular/core/testing'

import { ConfigurePractice } from './configure-practice'

describe('ConfigurePractice', () => {
  let component: ConfigurePractice
  let fixture: ComponentFixture<ConfigurePractice>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurePractice]
    }).compileComponents()

    fixture = TestBed.createComponent(ConfigurePractice)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
