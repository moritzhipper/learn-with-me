import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollectionDeleteForm } from './collection-delete-form';

describe('CollectionDeleteForm', () => {
  let component: CollectionDeleteForm;
  let fixture: ComponentFixture<CollectionDeleteForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollectionDeleteForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollectionDeleteForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
