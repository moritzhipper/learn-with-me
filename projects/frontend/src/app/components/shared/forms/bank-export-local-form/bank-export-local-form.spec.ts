import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankExportLocalForm } from './bank-export-local-form';

describe('BankExportLocalForm', () => {
  let component: BankExportLocalForm;
  let fixture: ComponentFixture<BankExportLocalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankExportLocalForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankExportLocalForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
