import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import prettier from "prettier";

const require = createRequire(import.meta.url);
const config = require("../index.json");

test("package entrypoint exposes the canonical formatting contract", async () => {
    assert.equal(config.singleQuote, true);
    assert.equal(config.semi, false);
    assert.equal(config.printWidth, 140);
    assert.equal(require("../package.json").main, "index.json");

    const source = 'const value = { foo: "bar" };\n';
    const formatted = await prettier.format(source, {
        ...config,
        parser: "babel",
    });

    assert.equal(formatted, "const value = { foo: 'bar' }\n");
});
