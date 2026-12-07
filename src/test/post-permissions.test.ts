import { describe, expect, it } from "vitest";
import { canDeletePost } from "@/lib/post-permissions";

describe("post deletion permissions", () => {
  it("allows the author to delete their own post", () => {
    expect(canDeletePost("author-1", "author-1")).toBe(true);
  });

  it("does not allow another member or a signed-out visitor to delete a post", () => {
    expect(canDeletePost("author-1", "viewer-2")).toBe(false);
    expect(canDeletePost("author-1", null)).toBe(false);
  });
});