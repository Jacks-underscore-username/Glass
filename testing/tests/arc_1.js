import { Glass } from "../../Glass.js";

/** @type {import("../run.js").TestFunc} */
export default (canvas) =>
  new Promise((resolve) => {
    const glass = new Glass(canvas);

    glass.on("beforeRender", () => {
      glass.arc({ x: 0, y: 0, radius: 10 }, "#0f03");
    });

    glass.on("afterRender", () => resolve());
  });
