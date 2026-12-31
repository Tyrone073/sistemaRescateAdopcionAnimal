import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { RescatesForm } from './rescates-form';

describe('RescatesForm', () => {
  let component: RescatesForm;
  let fixture: ComponentFixture<RescatesForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RescatesForm],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(RescatesForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
