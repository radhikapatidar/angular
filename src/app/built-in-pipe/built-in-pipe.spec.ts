import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuiltInPipe } from './built-in-pipe';

describe('BuiltInPipe', () => {
  let component: BuiltInPipe;
  let fixture: ComponentFixture<BuiltInPipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuiltInPipe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuiltInPipe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
