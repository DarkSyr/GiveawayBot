const { execSync } = require("child_process");

try {
    console.log("Starting build...");
    execSync("./node_modules/.bin/tsc", {
        stdio: "inherit"
    });
    console.log("Build successful!");
} catch (error) {
    console.error("Build failed!");
    process.exit(1);
}
