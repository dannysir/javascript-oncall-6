import {User} from "./User.js";

describe('User test', () => {
  test('User 예외처리', () => {
    const name = 'dannysir';
    const error = '[ERROR]';
    expect(() => new User(name)).toThrow(error);
  });
});