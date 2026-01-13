import os from 'os';
import fs from 'fs/promises';
async function main() {
    try {
        console.log("System Information")
        const freeMem = os.freemem();
        const cpuCores = os.cpus().length;
        console.log("Free Memory: " + freeMem);
        console.log("Total CPU Cores: " + cpuCores);
        console.log(" Starting File Operations");
        await fs.writeFile('data.txt', 'Hello World');
        console.log("1. data.txt has been created.");
        await fs.writeFile('Readme.md', '## This is first line in Readme');
        console.log("2. Readme.md has been created.");
        const content = await fs.readFile('data.txt', 'utf-8');
        console.log("3. Content of data.txt: " + content);
        await fs.appendFile('data.txt', '\nThis is second line');
        console.log("4. Text appended to data.txt.");
        await fs.unlink('Readme.md');
        console.log("5. Readme.md has been deleted.");

        console.log("\nSuccess: All operations finished successfully.");

    } 
    catch(error){
        console.error("An error occurred during operations: " + error.message);
    }
}
main();