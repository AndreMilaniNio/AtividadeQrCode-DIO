import prompt           from "prompt"
import mainPrompt       from "./prompts/prompt-main.js"

import CreateQrCode     from "./services/qr-code/create.js";
import CreatePassword   from "./services/password/create.js";

(async function main(){
    prompt.get(mainPrompt, async (err, result) => {

        switch (result.select) {
            case "1":
                console.log("Escolhido QrCode \n");
                await CreateQrCode();
                console.log("\n");
                break;
            case "2":
                console.log("Escolhido Password \n");
                await CreatePassword();
                console.log("\n");
                break;
            default:
                console.log("Algo deu errado! \n");
                break;
        }
    })
})()