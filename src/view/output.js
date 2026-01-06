import {Console} from "@woowacourse/mission-utils";

export class Output {
  outputResult(result) {
    result = result.map(([month, date, day, isHoliday, name]) => {
      return [`${month}월`, `${date}일`, `${day}${day !== '일' && day !== '토' && isHoliday ? '(휴일)' : ''}`, `${name}`];
    });

    Console.print(result.map(v => v.join(' ')).join('\n'));
  }
}