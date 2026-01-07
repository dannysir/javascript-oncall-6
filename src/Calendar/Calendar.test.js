import {Calendar} from "./Calendar.js";
import {ERROR_MSG} from "../constants.js";

describe('Calender test', () => {
  test('옳바른 입력 값 삽입', () => {
    const input = '5,수';
    const answer = [5, 2, '목', false];
    const calendar = new Calendar(input);

    calendar.next();

    expect(calendar.now()).toEqual(answer);
  });
});

describe('Calendar 예외처리', () => {
  test('잘못된 월 입력', () => {
    const input = '15,수';

    expect(() => new Calendar(input)).toThrow(ERROR_MSG.DEFAULT);
  });

  test('잘못된 요일 입력', () => {
    const input = '10,수요일';

    expect(() => new Calendar(input)).toThrow(ERROR_MSG.DEFAULT);
  });
});