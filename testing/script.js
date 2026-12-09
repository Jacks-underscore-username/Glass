(async () => {
  const canvas = /** @type {HTMLCanvasElement} */ (
    document.getElementById("canvas")
  );
  /** @type {Awaited<ReturnType<import("./run").TestFunc>>} */
  const result = await new Promise(async (resolve, reject) => {
    setTimeout(() => reject("Timeout exceeded"), 1000);
    try {
      /** @type {import("./run").TestFunc} */
      // @ts-expect-error
      const script = (await import("./test.js")).default;
      const response = await script(canvas);
      resolve(response);
    } catch (error) {
      reject(`Test threw error: ${error}`);
    }
  }).catch((err) => console.error(err));

  await fetch("/result", {
    method: "POST",
    headers: {
      "Content-Type": "application/text",
    },
    body:
      result === undefined
        ? canvas.toDataURL("image/png")
        : JSON.stringify({ image: canvas.toDataURL("image/png"), ...result }),
  });
})();
