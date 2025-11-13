import {ComponentFixture, TestBed, fakeAsync} from "@angular/core/testing";
import {CoursesModule} from "../courses.module";
import {CoursesCardListComponent} from "./courses-card-list.component";
import {DebugElement} from "@angular/core";
import {By} from "@angular/platform-browser";
import {setupCourses} from "../common/setup-test-data";

describe('CoursesCardListComponent', () => {
  let fixture: ComponentFixture<CoursesCardListComponent>;
  let componentInstance: CoursesCardListComponent;
  let el: DebugElement;

  beforeEach(fakeAsync(() => {
    TestBed.configureTestingModule({
      imports: [CoursesModule]
    }).compileComponents().then(() => {
      fixture = TestBed.createComponent(CoursesCardListComponent);
      componentInstance = fixture.componentInstance;
      el = fixture.debugElement;
    });
  }));


  it("should create the component", () => {
   expect(componentInstance).toBeTruthy();
  });

  it("should display the course list", () => {
    componentInstance.courses = setupCourses();
    fixture.detectChanges();
    const cards = el.queryAll(By.css('.course-card'));
    expect(cards).toBeTruthy();
    expect(cards.length).toBe(12);
  });


  it("should display the first course", () => {
    componentInstance.courses = setupCourses();
    fixture.detectChanges();
    const course = componentInstance.courses[0];
    const card = el.query(By.css('.course-card:first-child'));
    const title = card.query(By.css('mat-card-title'));
    const img = card.query(By.css('img'));
    expect(title.nativeElement.textContent).toBe(course.titles.description);
    expect(img.nativeElement.src).toBe(course.iconUrl);
  });
});


