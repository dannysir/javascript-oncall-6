import {Schedule} from "./Schedule.js";
import {ERROR_MSG} from "../constants.js";

describe('Schedule test', () => {
  test('get next member', () => {
    const week = ['서', '산', '공', '지', '혁'].join(',');
    const weekEnd = ['혁', '지', '공', '산', '서'].join(',');

    const isHolidayArr = [false, false, false, false, false, true, true, true];
    const answer = ['서', '산', '공', '지', '혁', '지', '혁', '공'];

    const schedule = new Schedule(week, weekEnd);

    isHolidayArr.forEach((flag, index) => {
      const result = schedule.next(flag);
      expect(result).toBe(answer[index]);
    });
  });

});

describe('Schedule 예외처리', () => {
  test('test 중복 이름', () => {
    const week = ['서', '서', '공', '지', '혁'].join(',');
    const weekEnd = ['혁', '지', '공', '산', '서'].join(',');

    expect(() => new Schedule(week, weekEnd)).toThrow(ERROR_MSG.DEFAULT);
  });

  test('test 주말 평일 다른 멤버', () => {
    const week = ['서', '산', '공', '지', '혁'].join(',');
    const weekEnd = ['김', '이', '공', '산', '서'].join(',');

    expect(() => new Schedule(week, weekEnd)).toThrow(ERROR_MSG.DEFAULT);
  });

  test('test 주말 평일 다른 멤버', () => {
    const week = ['서', '산', '공', '지', '혁'].join(',');
    const weekEnd = ['김', '이', '공', '산', '서'].join(',');

    expect(() => new Schedule(week, weekEnd)).toThrow(ERROR_MSG.DEFAULT);
  });
});