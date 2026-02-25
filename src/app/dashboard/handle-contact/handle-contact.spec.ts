import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HandleContact } from './handle-contact';

describe('HandleContact', () => {
  let component: HandleContact;
  let fixture: ComponentFixture<HandleContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HandleContact]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HandleContact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
