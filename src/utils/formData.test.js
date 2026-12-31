import { describe, it, expect } from "vitest";
import { appendFormValues } from "@/utils/formData";

describe("appendFormValues", () => {
  it("값이 없는 속성만 빼고 빈 문자열, 0, 파일은 그대로 담는다", () => {
    const formData = new FormData();
    const file = new File(["내용"], "a.png", { type: "image/png" });

    appendFormValues(formData, { nttSj: "", inqireCo: 0, file_0: file, option: null, atchFileId: undefined });

    expect([...formData.keys()]).toEqual(["nttSj", "inqireCo", "file_0"]);
    expect(formData.get("nttSj")).toBe("");
    expect(formData.get("inqireCo")).toBe("0");
    expect(formData.get("file_0").name).toBe("a.png");
  });
});
