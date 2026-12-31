import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankShareForm } from './bank-share-form';

describe('BankShareForm', () => {
  let component: BankShareForm;
  let fixture: ComponentFixture<BankShareForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankShareForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankShareForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
