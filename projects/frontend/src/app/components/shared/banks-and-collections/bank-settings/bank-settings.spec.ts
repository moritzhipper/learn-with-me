import { ComponentFixture, TestBed } from '@angular/core/testing'

import { BankSettings } from './bank-settings'

describe('BankSettings', () => {
  let component: BankSettings
  let fixture: ComponentFixture<BankSettings>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankSettings]
    }).compileComponents()

    fixture = TestBed.createComponent(BankSettings)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
