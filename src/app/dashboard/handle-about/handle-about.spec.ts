import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HandleAbout } from './handle-about';

describe('HandleAbout', () => {
  let component: HandleAbout;
  let fixture: ComponentFixture<HandleAbout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HandleAbout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HandleAbout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
