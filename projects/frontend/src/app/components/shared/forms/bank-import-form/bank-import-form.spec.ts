import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankImportForm } from './bank-import-form';

describe('BankImportForm', () => {
  let component: BankImportForm;
  let fixture: ComponentFixture<BankImportForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankImportForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankImportForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
