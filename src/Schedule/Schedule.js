import {ScheduleArray} from "../ScheduleArray/ScheduleArray.js";
import {ERROR_MSG} from "../constants.js";

export class Schedule {
  #member;
  #week;
  #weekEnd;
  #prev;

  constructor(week, weekEnd) {
    [week, weekEnd] = [week.split(','), weekEnd.split(',')];
    this.#validate(week, weekEnd);
    this.#member = new Set(week);
    this.#week = new ScheduleArray(week);
    this.#weekEnd = new ScheduleArray(weekEnd);
  }

  next(isHoliday) {
    const result = isHoliday ? this.#weekEnd.getNext(this.#prev) : this.#week.getNext(this.#prev);
    this.#prev = result;
    return result;
  }

  #validate(week, weekEnd) {
    const weekMember = new Set(week);
    const weekEndMember = new Set(weekEnd);

    if (weekMember.size !== week.length || weekEndMember.size !== weekEnd.length) throw new Error(ERROR_MSG.DEFAULT);
    if (weekMember.size !== weekEndMember.size) throw new Error(ERROR_MSG.DEFAULT);
    if (weekMember.size > 35 || weekMember.size < 5) throw new Error(ERROR_MSG.DEFAULT);

    weekMember.forEach((name) => {
      if (!weekEndMember.has(name)) throw new Error(ERROR_MSG.DEFAULT);
    });
  }
}