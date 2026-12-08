import { describe, expect, it } from "vitest";
import { getVisiblePostComments } from "@/lib/post-comments";

describe("post comment previews", () => {
  it("shows the two newest comments before the thread is expanded", () => {
    expect(getVisiblePostComments(["first", "second", "third"], false)).toEqual(["second", "third"]);
  });

  it("shows every comment after the thread is expanded", () => {
    expect(getVisiblePostComments(["first", "second", "third"], true)).toEqual([
      "first",
      "second",
      "third",
    ]);
  });
});