import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createUserData,
  updateUserData,
  deleteUserData,
  searchUsersData,
} from "./index.js";

test("create - nambah user baru, index otomatis 1", () => {
  const users = [];
  const newUser = createUserData(users, { name: "Ada", age: 20 });
  assert.deepEqual(newUser, { index: 1, name: "Ada", age: 20 });
  assert.equal(users.length, 1);
});

test("create - index lanjut dari yang terbesar", () => {
  const users = [
    { index: 1, name: "Ada", age: 20 },
    { index: 5, name: "Bob", age: 30 },
  ];
  const newUser = createUserData(users, { name: "Cal", age: 25 });
  assert.equal(newUser.index, 6);
});

test("update - ubah nama & umur user yang ada", () => {
  const users = [{ index: 1, name: "Ada", age: 20 }];
  const updated = updateUserData(users, 1, { name: "Eve", age: 25 });
  assert.equal(updated.name, "Eve");
  assert.equal(updated.age, 25);
});

test("update - partial update, kosongin nama = gak diubah", () => {
  const users = [{ index: 1, name: "Ada", age: 20 }];
  const updated = updateUserData(users, 1, { name: "", age: 25 });
  assert.equal(updated.name, "Ada");
  assert.equal(updated.age, 25);
});

test("update - id gak ketemu balikin null", () => {
  const users = [{ index: 1, name: "Ada", age: 20 }];
  assert.equal(updateUserData(users, 99, { name: "X", age: 1 }), null);
});

test("delete - hapus user yang ada", () => {
  const users = [{ index: 1, name: "Ada", age: 20 }];
  const result = deleteUserData(users, 1);
  assert.equal(result, true);
  assert.equal(users.length, 0);
});

test("delete - id gak ketemu balikin false, data gak berubah", () => {
  const users = [{ index: 1, name: "Ada", age: 20 }];
  const result = deleteUserData(users, 99);
  assert.equal(result, false);
  assert.equal(users.length, 1);
});

test("search by id - ketemu", () => {
  const users = [
    { index: 1, name: "Ada" },
    { index: 2, name: "Bob" },
  ];
  const result = searchUsersData(users, "id", 2);
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "Bob");
});

test("search by name - partial & case-insensitive", () => {
  const users = [
    { index: 1, name: "Ada Lovelace" },
    { index: 2, name: "Bob" },
  ];
  const result = searchUsersData(users, "name", "ada");
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "Ada Lovelace");
});

test("search by name - gak ketemu balikin array kosong", () => {
  const users = [{ index: 1, name: "Ada" }];
  const result = searchUsersData(users, "name", "zzz");
  assert.equal(result.length, 0);
});

test("regression: index corrupt gak bikin create NaN", () => {
  const users = [
    { index: 1, name: "Ada" },
    { index: undefined, name: "Corrupt" },
  ];
  const newUser = createUserData(users, { name: "Fresh", age: 1 });
  assert.equal(Number.isFinite(newUser.index), true);
});
