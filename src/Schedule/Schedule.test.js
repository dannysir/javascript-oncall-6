import {Schedule} from "./Schedule.js";

describe('schedule test', () => {
  const week = ['서', '산', '공', '지', '혁'];
  const weekEnd = ['혁', '지', '공', '산', '서'];

  test('st - test1', () => {
    const schedule = new Schedule(week, weekEnd);
    const answer = ['지', '혁', '공'];
    for (let i = 0; i < 5; i++) {
      schedule.next(false);
    }

    for (let i = 0; i < 3; i++) {
      expect(schedule.next(true)).toBe(answer[i]);
    }
  });
});