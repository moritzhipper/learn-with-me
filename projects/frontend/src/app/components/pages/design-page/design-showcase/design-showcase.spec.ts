import { ComponentFixture, TestBed } from '@angular/core/testing'
import { DesignShowcase } from './design-showcase'

describe('DesignShowcase', () => {
  let component: DesignShowcase
  let fixture: ComponentFixture<DesignShowcase>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesignShowcase]
    }).compileComponents()

    fixture = TestBed.createComponent(DesignShowcase)
    component = fixture.componentInstance
    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
