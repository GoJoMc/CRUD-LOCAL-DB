import fs from "node:fs/promises";
import { question, select } from "@topcli/prompts";

(async (fs, question, select) => {
    const file = "data.json";
    const selected = ["create", "read", "update", "delete", "exit"];

    let running = true;

    await createDBIfNotExists(file);
    await main();

    async function main() {
        while (running) {
            try {
                const answer = await select("task", {
                    choices: selected,
                    maxVisible: 5
                });

                if (answer === "exit") {
                    running = false;
                    break;
                } else if (answer === "create") {
                    const name4C = await inputAlphabet("Name : ");

                    const age4C = await inputNumber("Age : ");
                    await crud("create", { name4C, age4C });
                    continue;
                } else if (answer === "read") {
                    await crud("read");
                    continue;
                } else if (answer === "update") {
                    const id4U = await inputNumber("Id : ");
                    const name4U = await inputAlphabet("Name : ", true);
                    const age4U = await inputNumber("Age : ", true);
                    await crud("update", { id4U, name4U, age4U });
                    continue;
                } else if (answer === "delete") {
                    const id4D = await inputNumber("Id : ");
                    await crud("delete", { id4D });
                    continue;
                }
            } catch (err) {
                console.error(err);
                break;
            }
        }
    }

    async function crud(type, data) {
        const db = await getDB(file);

        if (type === "create") {
            const maxIndex =
                db.length > 0 ? Math.max(...db.map(item => item.index)) : 0;
            db.push({
                index: maxIndex + 1,
                name: data.name4C,
                age: data.age4C
            });

            console.log("Created");
        } else if (type === "read") {
            console.log("Result : ", db);
        } else if (type === "update") {
            const user4U = db.find(u => u.index === data.id4U);

            if (!user4U) return console.log("User not found");

            if (data.name4U !== "") user4U.name = data.name4U;
            if (data.age4U !== "") user4U.age = data.age4U;

            console.log("Updated");
        } else if (type === "delete") {
            const userIndex4D = db.findIndex(u => u.index === data.id4D);

            if (userIndex4D === -1) return console.log("User not found");

            db.splice(userIndex4D, 1);

            console.log("Deleted");
        }

        if (type !== "read") {
            await fs.writeFile(file, format(db));
        }
    }

    async function getDB(path) {
        try {
            return JSON.parse(await fs.readFile(path, "utf-8"));
        } catch (err) {
            console.log(err);
            return [];
        }
    }

    function format(json) {
        return JSON.stringify(json, null, 4);
    }

    async function inputAlphabet(text, isOptional = false) {
        return await question(text, {
            validators: [
                {
                    validate: value => {
                        if (isOptional && value === "") return;

                        const alphabet = /^[\p{L}\s]+$/u;
                        if (!alphabet.test(value)) {
                            return "not a alphabet";
                        }
                    }
                }
            ]
        });
    }

    async function inputNumber(text, isOptional = false) {
        return await question(text, {
            transformer: {
                transform(input) {
                    if (isOptional && input.trim() === "") {
                        return {
                            isValid: true,
                            transformed: ""
                        };
                    }
                    if (input.trim() === "")
                        return {
                            isValid: false,
                            error: "not a number"
                        };

                    const parsed = Number(input.replace(",", "."));
                    if (Number.isNaN(parsed)) {
                        return {
                            isValid: false,
                            error: "not a number"
                        };
                    }

                    return {
                        isValid: true,
                        transformed: parsed
                    };
                }
            }
        });
    }

    async function createDBIfNotExists(path) {
        try {
            await fs.readFile(path, "utf-8");
        } catch (err) {
            if (err.code !== "ENOENT") return console.error(err);

            await fs.writeFile(path, "[]");
            console.log("data.json created!");
        }
    }
})(fs, question, select);
