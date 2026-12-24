import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollectionAddForm } from './collection-add-form';

describe('CollectionAddForm', () => {
  let component: CollectionAddForm;
  let fixture: ComponentFixture<CollectionAddForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollectionAddForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollectionAddForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
