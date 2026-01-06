export class Calendar {
  #month;
  #day = ['월', '화', '수', '목', '금', '토', '일'];
  #indexOfDay;
  #today = Array(3);

  constructor(input) {
    const [month, day] = input.split(',');
    this.#validate(month, day);
    this.#month = +month;
    this.#indexOfDay = this.#day.indexOf(day);
    this.#today = [+month, 1, day];
  }

  now() {
    return [...this.#today, this.isHoliday(...this.#today)];
  }

  next() {
    this.#indexOfDay = (this.#indexOfDay + 1) % 7;
    this.#today = [this.#month, this.#today[1] + 1, this.#day[this.#indexOfDay]];
  }

  isHoliday(month, day) {
    if (this.#day[this.#indexOfDay] === '토' || this.#day[this.#indexOfDay] === '일') return true;
    const holiday = new Set(['1,1', '3,1', '5,5', '6,6', '8,15', '10,3', '10,9', '12,25']);
    return holiday.has([month, day].join(','));
  }

  getMaxDate() {
    const datePerMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return datePerMonth[this.#month - 1];
  }

  #validate(month, day) {
    if (isNaN(month) || !day) throw new Error('[Error] cal 1');
    if (month < 1 || month > 12) throw new Error('[ERROR] cal 2');
    if (!this.#day.find(value => value === day)) throw new Error('[ERROR] cal 3');
  }
}
