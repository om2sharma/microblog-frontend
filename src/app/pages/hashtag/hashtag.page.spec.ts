import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HashtagPage } from './hashtag.page';

describe('HashtagPage', () => {
  let component: HashtagPage;
  let fixture: ComponentFixture<HashtagPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HashtagPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HashtagPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
