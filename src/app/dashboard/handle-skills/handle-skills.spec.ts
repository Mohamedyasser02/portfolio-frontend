import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HandleSkills } from './handle-skills';

describe('HandleSkills', () => {
  let component: HandleSkills;
  let fixture: ComponentFixture<HandleSkills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HandleSkills]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HandleSkills);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
