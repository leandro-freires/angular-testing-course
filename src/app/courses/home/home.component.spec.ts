import {ComponentFixture, fakeAsync, flush, TestBed, waitForAsync} from '@angular/core/testing';
import {CoursesModule} from '../courses.module';
import {DebugElement} from '@angular/core';

import {HomeComponent} from './home.component';
import {CoursesService} from "../services/courses.service";
import {setupCourses} from "../common/setup-test-data";
import {By} from "@angular/platform-browser";
import {of} from "rxjs";
import {click} from "../common/test-utils";


describe('HomeComponent', () => {

  let fixture: ComponentFixture<HomeComponent>;
  let component: HomeComponent;
  let el: DebugElement;
  const coursesServiceMock = jasmine.createSpyObj('CoursesService', ['findAllCourses']);
  const beginnerCourses = setupCourses().filter(course => course.category === 'BEGINNER');
  const advancedCourses = setupCourses().filter(course => course.category === 'ADVANCED');

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [CoursesModule],
      providers: [{ provide: CoursesService, useValue: coursesServiceMock }]
    }).compileComponents()
      .then(() => {
        fixture = TestBed.createComponent(HomeComponent);
        component = fixture.componentInstance;
        el = fixture.debugElement;
      });
  }));

  it("should create the component", () => {
    expect(component).toBeTruthy();
  });

  it("should display only beginner courses", () => {
    coursesServiceMock.findAllCourses.and.returnValue(of(beginnerCourses));
    fixture.detectChanges();
    const tabElements = el.queryAll(By.css('.mdc-tab'));
    expect(tabElements.length).toBe(1);
  });


  it("should display only advanced courses", () => {
    coursesServiceMock.findAllCourses.and.returnValue(of(advancedCourses));
    fixture.detectChanges();
    const tabElements = el.queryAll(By.css('.mdc-tab'));
    expect(tabElements.length).toBe(1);
  });


  it("should display both tabs", () => {
    coursesServiceMock.findAllCourses.and.returnValue(of(setupCourses()));
    fixture.detectChanges();
    const tabElements = el.queryAll(By.css('.mdc-tab'));
    expect(tabElements.length).toBe(2);
  });


  it("should display advanced courses when tab clicked - DoneFn case", (done: DoneFn) => {
    coursesServiceMock.findAllCourses.and.returnValue(of(setupCourses()));
    fixture.detectChanges();
    const tabs = el.queryAll(By.css('.mdc-tab'));
    click(tabs[1]);
    fixture.detectChanges();

    setTimeout(() => {
      const cardBody = el.query(By.css('.mat-mdc-tab-body-active'));
      const cardTitle = cardBody.queryAll(By.css('.mat-mdc-card-title'));
      expect(cardTitle[0].nativeElement.textContent).toContain('Angular Security Course');
      done();
    }, 500);
  });

  it('should display advanced courses when tab clicked - fakeAsync case', fakeAsync(() => {
    coursesServiceMock.findAllCourses.and.returnValue(of(setupCourses()));
    fixture.detectChanges();
    const tabs = el.queryAll(By.css('.mdc-tab'));
    click(tabs[1]);
    fixture.detectChanges();
    flush();
    const cardBody = el.query(By.css('.mat-mdc-tab-body-active'));
    const cardTitle = cardBody.queryAll(By.css('.mat-mdc-card-title'));
    expect(cardTitle[0].nativeElement.textContent).toContain('Angular Security Course');
  }));

});


