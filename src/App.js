import {Input} from "./view/Input.js";
import {Console} from "@woowacourse/mission-utils";
import {Calendar} from "./Calendar/Calendar.js";
import {Schedule} from "./Schedule/Schedule.js";
import {Output} from "./view/Output.js";

class App {
  #input;
  #output;
  #calendar;
  #schedule;

  constructor() {
    this.#input = new Input();
    this.#output = new Output();
  }

  async run() {
    // 입력 받기 1
    this.#calendar = await this.#getMonthAndDay();
    // 입력 받기 2
    this.#schedule = await this.#getMember();

    const result = this.#calc();
    // 출력
    this.#output.printResult(result);
  }

  #calc() {
    const maxDate = this.#calendar.calcMaxDate();
    const result = [];

    for (let i = 0; i < maxDate; i++) {
      const [month, date, day, isHoliday] = this.#calendar.now();
      const name = this.#schedule.next(isHoliday);
      result.push([month, date, day, isHoliday, name]);
      this.#calendar.next();
    }

    return result;
  }

  async #getMonthAndDay() {
    while (true) {
      try {
        const input = await this.#input.question1();
        return new Calendar(input);
      } catch (e) {
        Console.print(e.message);
      }
    }
  }

  async #getMember() {
    while (true) {
      try {
        const input1 = await this.#input.question2();
        const input2 = await this.#input.questions3();
        return new Schedule(input1, input2);
      } catch (e) {
        Console.print(e.message);
      }
    }
  }
}

export default App;
