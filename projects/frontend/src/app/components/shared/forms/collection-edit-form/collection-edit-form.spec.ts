import { ComponentFixture, TestBed } from '@angular/core/testing'

import { CollectionEditForm } from './collection-edit-form'

describe('CollectionEditForm', () => {
  let component: CollectionEditForm
  let fixture: ComponentFixture<CollectionEditForm>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollectionEditForm]
    }).compileComponents()

    fixture = TestBed.createComponent(CollectionEditForm)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
