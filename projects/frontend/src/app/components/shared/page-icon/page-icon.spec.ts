import { ComponentFixture, TestBed } from '@angular/core/testing'

import { PageIcon } from './page-icon'

describe('PageIcon', () => {
  let component: PageIcon
  let fixture: ComponentFixture<PageIcon>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageIcon]
    }).compileComponents()

    fixture = TestBed.createComponent(PageIcon)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
