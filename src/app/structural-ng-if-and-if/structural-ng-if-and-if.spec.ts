import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructuralNgIfAndIf } from './structural-ng-if-and-if';

describe('StructuralNgIfAndIf', () => {
  let component: StructuralNgIfAndIf;
  let fixture: ComponentFixture<StructuralNgIfAndIf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralNgIfAndIf]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StructuralNgIfAndIf);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
