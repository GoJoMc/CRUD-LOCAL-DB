import fs from "node:fs/promises";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

(async (fs, readline, input, output) => {
    const rl = readline.createInterface({ input, output });
    const file = "data.json";

    let running = true;

    process.on("SIGINT", () => {
        running = false;
        console.log("\nBye!");
        rl.close();
    });

    await createDBIfNotExists(file);
    main();

    async function main() {
        while (running) {
            try {
                const answer = await rl.question("task : ");

                if (answer === "exit") {
                    running = false;
                    rl.close();
                    break;
                }

                if (answer === "create") {
                    const name4C = await rl.question("Name : ");
                    const age4C = await rl.question("Age : ");
                    await crud("create", { name4C, age4C });
                    continue;
                }

                if (answer === "read") {
                    await crud("read");
                    continue;
                }

                if (answer === "update") {
                    const id4U = await rl.question("Id : ");
                    const name4U = await rl.question("Name : ");
                    const age4U = await rl.question("Age : ");
                    await crud("update", { id4U, name4U, age4U });
                    continue;
                }

                if (answer === "delete") {
                    const id4D = await rl.question("Id : ");
                    await crud("delete", { id4D });
                    continue;
                }

                console.log("Unknown command");
            } catch (err) {
                if (err.code === "ABORT_ERR") {
                    running = false;
                    rl.close();
                    break;
                }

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
        }

        if (type === "read") {
            console.log("Result : ", db);
        }

        if (type === "update") {
            const id4UNmbr = Number(data.id4U);
            const user4U = db.find(u => u.index === id4UNmbr);

            if (!user4U) return console.log("User not found");

            if (data.name4U.trim()) user4U.name = data.name4U;
            if (data.age4U.trim()) user4U.age = data.age4U;

            console.log("Updated");
        }

        if (type === "delete") {
            const id4DNmbr = Number(data.id4D);
            const userIndex4D = db.findIndex(
                u => u.index.toString() === id4DNmbr
            );

            if (userIndex4D === -1) return console.log("User not found");

            db.splice(userIndex4D, 1);

            console.log("Deleted");
        }

        if (type !== "read") {
            await fs.writeFile(file, format(db));
        }
    }

    async function getDB(path) {
        return JSON.parse(await fs.readFile(path, "utf-8"));
    }

    function format(json) {
        return JSON.stringify(json, null, 4);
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
})(fs, readline, input, output);
