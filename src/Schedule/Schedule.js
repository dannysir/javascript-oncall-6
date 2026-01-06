import {User} from "../User/User.js";

export class Schedule {
  #week;
  #weekEnd;
  #weekIndex = 0;
  #weekEndIndex = 0;
  #weekNext;
  #weekEndNext;
  #every = new Map();
  #prev;

  constructor(week, weekEnd) {
    week = week.split(',');
    weekEnd = weekEnd.split(',');
    this.#validate(week, weekEnd);
    this.#initUser(week, weekEnd);
    this.#week = week.map(name => this.#every.get(name));
    this.#weekEnd = weekEnd.map(name => this.#every.get(name));
  }

  next(isWeekEnd) {
    const { array, index, nextKey } = this.#getScheduleConfig(isWeekEnd);

    this.#prev = this.#getNextValue(array, index, nextKey);
    this.#updateIndex(isWeekEnd, array.length);

    return this.#prev.getName();
  }

  #getScheduleConfig(isWeekEnd) {
    return isWeekEnd
      ? { array: this.#weekEnd, index: this.#weekEndIndex, nextKey: this.#weekEndNext }
      : { array: this.#week, index: this.#weekIndex, nextKey: this.#weekNext };
  }

  #getNextValue(array, index, nextKey) {
    const nextValue = this[nextKey];

    if (nextValue) {
      this[nextKey] = null;
      return nextValue;
    }

    if (this.#prev === array[index]) {
      this[nextKey] = array[index];
      return array[index + 1];
    }

    return array[index];
  }

  #updateIndex(isWeekEnd, arrayLength) {
    if (isWeekEnd) {
      this.#weekEndIndex = (this.#weekEndIndex + 1) % arrayLength;
    } else {
      this.#weekIndex = (this.#weekIndex + 1) % arrayLength;
    }
  }

  #initUser(week, weekEnd) {
    const everySet = [...new Set(week.concat(weekEnd))];
    everySet.forEach(name => {
      this.#every.set(name, new User(name));
    });
  }

  #validate(week, weekEnd) {

  }
}