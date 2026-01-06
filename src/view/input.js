import {Console} from "@woowacourse/mission-utils";

export class Input {
  async getMonthAndStartDay() {
    return await Console.readLineAsync('질문 1');
  }

  async getWeekMember() {
    return await Console.readLineAsync('질문 2 평일');
  }

  async getWeekendMember() {
    return await Console.readLineAsync('질문 2 평일');
  }
}