import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinFilterDialogComponent } from './join-filter-dialog.component';

describe('JoinFilterDialogComponent', () => {
  let component: JoinFilterDialogComponent;
  let fixture: ComponentFixture<JoinFilterDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JoinFilterDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JoinFilterDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
