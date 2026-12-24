import { ComponentFixture, TestBed } from '@angular/core/testing'

import { BankEditForm } from './bank-edit-form'

describe('BankEditForm', () => {
  let component: BankEditForm
  let fixture: ComponentFixture<BankEditForm>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankEditForm]
    }).compileComponents()

    fixture = TestBed.createComponent(BankEditForm)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
