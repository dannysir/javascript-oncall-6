export class User {
  #name;
  constructor(name) {
    this.#validate(name);
    this.#name = name;
  }

  getName() {
    return this.#name;
  }

  #validate(name) {

  }
}