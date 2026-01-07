import {Console} from "@woowacourse/mission-utils";
import {QUESTIONS} from "../constants.js";

export class Input {
  async question1() {
    return Console.readLineAsync(QUESTIONS.MONTH_DAY);
  }

  async question2() {
    return Console.readLineAsync(QUESTIONS.WEEK);
  }

  async questions3() {
    return Console.readLineAsync(QUESTIONS.WEEKEND);
  }
}