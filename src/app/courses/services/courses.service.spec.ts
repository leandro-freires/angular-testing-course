import {TestBed} from "@angular/core/testing";
import {CoursesService} from "./courses.service";
import {HttpTestingController, provideHttpClientTesting} from "@angular/common/http/testing";
import {provideHttpClient} from "@angular/common/http";
import {COURSES, findLessonsForCourse} from "../../../../server/db-data";
import {Course} from "../model/course";

describe('CoursesService', () => {
  let coursesService: CoursesService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        CoursesService
      ]
    });

    coursesService = TestBed.inject(CoursesService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should retrieve all courses', () => {
    coursesService.findAllCourses().subscribe(courses => {
      expect(courses).toBeTruthy();
      expect(courses.length).toEqual(12);
      const course = courses.find(course => course.id === 12);
      expect(course.titles.description).toBe('Angular Testing Course');
    });

    const req = httpTestingController.expectOne('/api/courses');
    expect(req.request.method).toBe('GET');
    req.flush({ payload: Object.values(COURSES) });
  });

  it('should get the course id 12', () => {
    coursesService.findCourseById(12).subscribe(course => {
      expect(course).toBeTruthy();
      expect(course.titles.description).toBe('Angular Testing Course');
    });

    const req = httpTestingController.expectOne('/api/courses/12');
    expect(req.request.method).toBe('GET');
    req.flush(COURSES[12]);
  });

  it('should save the course data', () => {
    const course: Partial<Course> = { titles: { description: 'Testing Course' } };

    coursesService.saveCourse(12, course).subscribe(course => {
      expect(course.id).toBe(12);
    });

    let req = httpTestingController.expectOne('/api/courses/12');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.titles.description).toBe(course.titles.description);
    req.flush({
      ...COURSES[12],
      ...course
    })
  });

  it('should throw error when save the course data', () => {
    const course: Partial<Course> = { titles: { description: 'Testing Course' } };

    coursesService.saveCourse(12, course).subscribe({
      next: () => fail('the save course operation should have failed'),
      error: (err) => {
        expect(err.status).toBe(500);
      }
    });

    const req = httpTestingController.expectOne('/api/courses/12');
    expect(req.request.method).toBe('PUT');
    req.flush('Save course failed', { status: 500, statusText: 'Internal Error Server '})
  });

  it('shoud find a list of lessons', () => {
    coursesService.findLessons(12).subscribe(lessons => {
      expect(lessons).toBeTruthy();
      expect(lessons.length).toBe(3);
    });

    const req = httpTestingController.expectOne(req => req.url === '/api/lessons');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('courseId')).toBe('12');
    expect(req.request.params.get('filter')).toBe('');
    expect(req.request.params.get('sortOrder')).toBe('asc');
    expect(req.request.params.get('pageNumber')).toBe('0');
    expect(req.request.params.get('pageSize')).toBe('3');
    req.flush({
      payload: findLessonsForCourse(12).slice(0, 3)
    })
  });

  afterEach(() => {
    httpTestingController.verify();
  });
});
