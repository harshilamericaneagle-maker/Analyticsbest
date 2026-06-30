
const sharp = require("sharp");
const path = require("path");

const imgPath = "C:\\Users\\prati\\Downloads\\image.png";

async function run() {
  try {
    const cropped = await sharp(imgPath)
      .extract({ left: 1283, top: 57, width: 150, height: 150 })
      .toBuffer();

    const mask = Buffer.from(
      `<svg width="150" height="150">
         <circle cx="75" cy="75" r="43" fill="black" />
       </svg>`
    );

    const masked = await sharp(cropped)
      .composite([{ input: mask, blend: "dest-in" }])
      .toBuffer();

    await sharp({
      create: {
        width: 150,
        height: 150,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 0 }
      }
    })
    .composite([{ input: masked }])
    .toFile("avatar-luzelena-test-v3.png");

    console.log("Successfully generated candidate v3 at radius 43.");
  } catch (err) {
    console.error(err);
  }
}
run();

