import { JSONFilePreset } from "lowdb/node";
import { question, select } from "@topcli/prompts";

export function getNextIndex(users) {
  const validIndexes = users.map((u) => u.index).filter(Number.isFinite);
  return validIndexes.length > 0 ? Math.max(...validIndexes) + 1 : 1;
}

export function createUserData(users, { name, age }) {
  const user = { index: getNextIndex(users), name, age };
  users.push(user);
  return user;
}

export function updateUserData(users, id, { name, age }) {
  const user = users.find((u) => u.index === id);
  if (!user) return null;

  if (name) user.name = name;
  if (typeof age === "number") user.age = age;
  return user;
}

export function deleteUserData(users, id) {
  const index = users.findIndex((u) => u.index === id);
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
}

export function searchUsersData(users, searchBy, value) {
  if (searchBy === "id") return users.filter((u) => u.index === value);
  if (searchBy === "name")
    return users.filter((u) =>
      u.name.toLowerCase().includes(value.toLowerCase()),
    );
  return [];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await main();
}

async function main() {
  const db = await JSONFilePreset("data.json", { users: [] });
  while (true) {
    try {
      const action = await select("task", {
        choices: [
          "create",
          "read",
          "update",
          "delete",
          "searchById",
          "searchByName",
          "exit",
        ],
        maxVisible: 5,
      });

      switch (action) {
        case "create":
          await createUser(db);
          break;
        case "read":
          readUsers(db);
          break;
        case "update":
          await updateUser(db);
          break;
        case "delete":
          await deleteUser(db);
          break;
        case "searchById":
          await searchUsers(db, "id");
          break;
        case "searchByName":
          await searchUsers(db, "name");
          break;
        case "exit":
          return;
      }
    } catch (err) {
      if (err.name === "AbortError" || err.code === "ERR_USE_AFTER_CLOSE") {
        return;
      }
      console.error(err);
    }
  }
}

async function createUser(db) {
  const name = await inputAlphabet("Name : ");
  const age = await inputNumber("Age : ");

  createUserData(db.data.users, { name, age });

  await db.write();
  console.log("Created");
}

function readUsers(db) {
  console.log("Result : ", db.data.users);
}

async function updateUser(db) {
  const id = await inputNumber("Id : ");
  const name = await inputAlphabet("Name : ", true);
  const age = await inputNumber("Age : ", true);

  const user = updateUserData(db.data.users, id, { name, age });
  if (!user) {
    console.log("User not found");
    return;
  }

  await db.write();
  console.log("Updated");
}

async function deleteUser(db) {
  const id = await inputNumber("Id : ");
  const deleted = deleteUserData(db.data.users, id);

  if (!deleted) {
    console.log("User not found");
    return;
  }

  await db.write();
  console.log("Deleted");
}

async function searchUsers(db, searchBy) {
  const value =
    searchBy === "id"
      ? await inputNumber(`Enter id to search: `)
      : await inputAlphabet(`Enter name to search: `);

  console.log("Result : ", searchUsersData(db.data.users, searchBy, value));
}

async function inputAlphabet(text, isOptional = false) {
  return await question(text, {
    validators: [
      {
        validate: (value) => {
          if (isOptional && value === "") return;

          if (!/^[\p{L}\s]+$/u.test(value)) {
            return "not an alphabet";
          }
        },
      },
    ],
  });
}

async function inputNumber(text, isOptional = false) {
  return await question(text, {
    transformer: {
      transform(input) {
        if (isOptional && input.trim() === "") {
          return { isValid: true, transformed: "" };
        }

        if (input.trim() === "") {
          return { isValid: false, error: "not a number" };
        }

        const parsed = Number(input);
        if (!Number.isInteger(parsed)) {
          return { isValid: false, error: "not a whole number" };
        }

        return { isValid: true, transformed: parsed };
      },
    },
  });
}
