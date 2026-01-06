import {Input} from "./view/input.js";
import {Schedule} from "./Schedule/Schedule.js";
import {Console} from "@woowacourse/mission-utils";
import {Calendar} from "./Calendar/Calendar.js";
import {Output} from "./view/output.js";

class App {
  #input;
  #output;
  #schedule;
  #calendar;

  constructor() {
    this.#input = new Input();
    this.#output = new Output();
  }

  async run() {
    this.#calendar = await this.#input1();
    this.#schedule = await this.#input2();

    const result = this.#calc();

    this.#output.outputResult(result);
  }

  #calc() {
    const result = [];
    for (let i = 0; i < this.#calendar.getMaxDate(); i++) {
      const [month, date, day, isHoliday] = this.#calendar.now();
      const name = this.#schedule.next(isHoliday);
      result.push([month, date, day, isHoliday, name]);
      this.#calendar.next();
    }
    return result;
  }

  async #input1() {
    while (true) {
      try {
        const input = await this.#input.getMonthAndStartDay();
        return new Calendar(input);
      } catch (e) {
        Console.print(e.message);
      }
    }
  }

  async #input2() {
    while (true) {
      try {
        const weekMember = await this.#input.getWeekMember();
        const weekendMember = await this.#input.getWeekendMember();
        return new Schedule(weekMember, weekendMember);
      } catch (e) {
        Console.print('[ERROR]');
      }
    }
  }
}

export default App;
