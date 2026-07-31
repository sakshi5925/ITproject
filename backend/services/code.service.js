import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import vm from "vm";

export const executeCode = async ({ code, language }) => {
    if (!code || !language) {
        const error = new Error("Code and language are required");
        error.status = 400;
        throw error;
    }

    let command, args, filename, outputFile;
    let output = "";

    const tempDir = path.join(process.cwd(), "tmp");

    if (!fs.existsSync(tempDir)) {
        fs.mkdirSync(tempDir);
    }

    // JavaScript execution
    if (language === "javascript") {
        try {
            const sandbox = {
                console: {
                    log: (...args) => {
                        output += args.join(" ") + "\n";
                    },
                },
            };

            vm.createContext(sandbox);

            vm.runInContext(code, sandbox, {
                timeout: 5000,
            });

            return output.trim() || "No output";
        } catch (err) {
            return `Runtime Error: ${err.message}`;
        }
    }

    switch (language) {
        case "python":
            filename = path.join(tempDir, "script.py");
            command = "python";
            args = [filename];
            break;

        case "java":
            filename = path.join(tempDir, "Main.java");
            command = "javac";
            args = [filename];
            break;

        case "c":
            filename = path.join(tempDir, "program.c");
            outputFile = path.join(tempDir, "program_c.out");
            command = "gcc";
            args = [filename, "-o", outputFile];
            break;

        case "cpp":
            filename = path.join(tempDir, "program.cpp");
            outputFile = path.join(tempDir, "program_cpp.out");
            command = "g++";
            args = [filename, "-o", outputFile];
            break;

        default:
            const error = new Error("Unsupported language");
            error.status = 400;
            throw error;
    }

    fs.writeFileSync(filename, code);

    return new Promise((resolve, reject) => {
        const compilationProcess = spawn(command, args);

        let errorOccurred = false;

        compilationProcess.stderr.on("data", (data) => {
            output += `Compilation Error: ${data.toString()}`;
            errorOccurred = true;
        });

        compilationProcess.on("close", () => {
            if (errorOccurred) {
                cleanup();
                return resolve(output.trim());
            }

            let executionProcess;

            if (language === "c" || language === "cpp") {
                if (!fs.existsSync(outputFile)) {
                    cleanup();
                    return resolve("Compilation failed: No executable found.");
                }

                executionProcess = spawn(outputFile);

            } else if (language === "java") {

                executionProcess = spawn("java", [
                    "-cp",
                    tempDir,
                    "Main",
                ]);

            } else {

                executionProcess = spawn(command, [filename]);

            }

            executionProcess.stdout.on("data", (data) => {
                output += data.toString();
            });

            executionProcess.stderr.on("data", (data) => {
                output += `Runtime Error: ${data.toString()}`;
            });

            executionProcess.on("close", () => {
                cleanup();
                resolve(output.trim() || "No output");
            });
        });

        function cleanup() {
            if (filename && fs.existsSync(filename))
                fs.unlinkSync(filename);

            if (outputFile && fs.existsSync(outputFile))
                fs.unlinkSync(outputFile);
        }
    });
};