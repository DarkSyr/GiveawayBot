const { execSync } = require("child_process");

try {
    console.log("Starting build...");
    execSync("npx tsc", { stdio: "inherit" });
    console.log("Build successful!");
} catch (error) {
    console.error("Build failed!");
    process.exit(1);
}
