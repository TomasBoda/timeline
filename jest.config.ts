import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({
    dir: "./",
});

const config: Config = {
    coverageProvider: "v8",
    testEnvironment: "jsdom",
    moduleNameMapper: {
        "@/engine/*": "./engine*",
        "@/hooks/*": "./hooks*",
        "@/screens/*": "./screens*",
        "@/components/*": "./components*",
        "^compostjs$": "<rootDir>/__mocks__/compostjs.ts",
    },
};

export default createJestConfig(config);
