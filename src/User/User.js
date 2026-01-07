import {ERROR_MSG} from "../constants.js";

export class User {
  #name;

  constructor(name) {
    this.#validate(name);
    this.#name = name.trim();
  }

  getName() {
    return this.#name;
  }

  #validate(name) {
    if (!name) throw new Error(ERROR_MSG.DEFAULT);
    if (name.trim() === '') throw new Error(ERROR_MSG.DEFAULT);
    if (name.trim().length > 5) throw new Error(ERROR_MSG.DEFAULT);
  }
}