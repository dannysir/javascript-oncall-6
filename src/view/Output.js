import {Console} from "@woowacourse/mission-utils";

export class Output {
  printResult(result) {
    const formattedResult = this.#format(result);

    Console.print(formattedResult.join('\n'));
  }

  #format(result) {
    result = result.map(([month, date, day, isHoliday, name]) => {
      return `${month}월 ${date}일 ${this.#formatDay(day, isHoliday)} ${name}`;
    });
    return result;
  }

  #formatDay(day, isHoliday) {
    if (isHoliday) {
      if (day !== '토' && day !== '일') {
        return `${day}(휴일)`;
      }
    }
    return day;
  }
}