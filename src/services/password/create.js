import chalk from "chalk";
import Handle from "./handle.js"

async function CreatePassword() {
    console.log(chalk.green("password"));
    const password = await Handle();
    console.log(password)
}

export default CreatePassword