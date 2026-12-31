import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LanguageMatchSelectForm } from './language-match-select-form';

describe('LanguageMatchSelectForm', () => {
  let component: LanguageMatchSelectForm;
  let fixture: ComponentFixture<LanguageMatchSelectForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LanguageMatchSelectForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LanguageMatchSelectForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
