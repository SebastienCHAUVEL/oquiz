import { describe, it } from "node:test";
import assert from "node:assert";
import { adminRequester } from "../../test/index.ts";

describe("Helmet middleware", () => {
  it("should remove unsafe headers from API response", async () => {
    const { headers } = await adminRequester.get("/levels");

    assert.equal(headers['x-powered-by'], undefined);
  });
});
