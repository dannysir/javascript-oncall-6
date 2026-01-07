import {ScheduleArray} from "./ScheduleArray.js";

describe('Schedule test', () => {
  test('get next test', () => {
    const arr = [1, 2, 3, 4, 5].map(v => String(v));
    const result = [2, 1, 3, 4, 5, 1, 2, 3, 4, 5].map(v => String(v));
    const scheduleArr = new ScheduleArray(arr);
    let prev = '1';

    const run = () => {
      prev = scheduleArr.getNext(prev);
      return prev;
    };

    for (let i = 0; i < result.length; i++) {
      expect(run()).toBe(result[i]);
    }
  });
});