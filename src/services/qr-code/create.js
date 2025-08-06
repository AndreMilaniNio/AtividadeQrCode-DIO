import prompt       from "prompt";
import qrcodePrompt from "../../prompts/prompt-qrcode.js";
import Handle       from "./handle.js";

async function CreateQrCode(){
    
    prompt.get(qrcodePrompt, Handle)
    prompt.start()
}

export default CreateQrCode