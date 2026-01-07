import {ERROR_MSG} from "../constants.js";

export class Calendar {
  #month;
  #date;
  #days = ['월', '화', '수', '목', '금', '토', '일'];
  #dayIndex;
  #maxDate;

  constructor(input) {
    const inputArr = input.split(',');
    this.#validate(inputArr);
    this.#month = +inputArr[0];
    this.#dayIndex = this.#days.indexOf(inputArr[1]);
    this.#date = 1;
    this.#maxDate = this.calcMaxDate(+inputArr[0]);
  }

  now() {
    return [this.#month, this.#date, this.#days[this.#dayIndex], this.#isHoliday()];
  }

  next() {
    this.#date++;
    this.#dayIndex = (this.#dayIndex + 1) % 7;
    if (this.#date > this.#maxDate) {
      this.#month = ((this.#month) % 12) + 1;
      this.#maxDate = this.calcMaxDate(this.#month);
      this.#date = 1;
    }
  }

  #isHoliday() {
    const holiday = ['1-1', '3-1', '5-5', '6-6', '8-15', '10-3', '10-9', '12-25'];
    const day = this.#days[this.#dayIndex];
    if (day === '토' || day === '일') return true;
    if (holiday.find(v => v === `${this.#month}-${this.#date}`)) return true;
    return false;
  }

  calcMaxDate() {
    const monthlyMaxDate = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return monthlyMaxDate[this.#month - 1];
  }

  #validate(arr) {
    if (arr.length !== 2) throw new Error(ERROR_MSG.DEFAULT + '1');
    if (isNaN(arr[0])) throw new Error(ERROR_MSG.DEFAULT + '2');
    if (!this.#days.find(day => day === arr[1])) throw new Error(ERROR_MSG.DEFAULT + '3');
    if (+arr[0] < 1 || +arr[0] > 12) throw new Error(ERROR_MSG.DEFAULT + '4');
    if (!this.#days.find(v => v === arr[1])) throw new Error(ERROR_MSG.DEFAULT + '5');
  }
}
