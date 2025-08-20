import { screen } from "@testing-library/dom";
import { fireEvent } from "@testing-library/dom";
import "@testing-library/jest-dom";
import "./Button"; // registers <my-button>
import EvincedUT from "@evinced/unit-tester";

describe("MyButton Component", () => {
  test("Evinced analyzeButton works", async () => {
    document.body.innerHTML = `<my-button></my-button>`;

    // const el = screen.getByRole("button", { name: /open modal/i });
    // fireEvent.click(el);

    const results = await EvincedUT.analyzeButton({ role: "button" });
    console.log("Issues Found =", results);
  });
});
