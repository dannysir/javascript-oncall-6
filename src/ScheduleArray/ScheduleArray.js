import {User} from "../User/User.js";

export class ScheduleArray {
  #arr;
  #waitingQueue = [];
  #next;

  constructor(arr) {
    this.#validate(arr);
    this.#arr = arr.map(name => new User(name));
    this.#next = 0;
  }

  getNext(prev) {
    let next = this.#arr[this.#next];
    this.#increaseNext();
    if (this.#waitingQueue.length) {
      next = this.#waitingQueue.shift();
      return next.getName();
    }

    if (prev === next.getName()) {
      this.#waitingQueue.push(next);
      return this.#arr[this.#next].getName();
    }

    return next.getName();
  }

  #increaseNext() {
    this.#next = (this.#next + 1) % this.#arr.length;
  }

  #validate(arr) {

  }
}