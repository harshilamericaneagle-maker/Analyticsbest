
const sharp = require("sharp");
const path = require("path");

const imgPath = "C:\\Users\\prati\\Downloads\\image.png";

async function run() {
  try {
    const cropped = await sharp(imgPath)
      .extract({ left: 1293, top: 67, width: 130, height: 130 })
      .toBuffer();

    const mask = Buffer.from(
      `<svg width="130" height="130">
         <circle cx="65" cy="65" r="49" fill="black" />
       </svg>`
    );

    const masked = await sharp(cropped)
      .composite([{ input: mask, blend: "dest-in" }])
      .toBuffer();

    await sharp({
      create: {
        width: 130,
        height: 130,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 0 }
      }
    })
    .composite([{ input: masked }])
    .toFile("avatar-luzelena-test.png");

    console.log("Successfully generated candidate at radius 49.");
  } catch (err) {
    console.error(err);
  }
}
run();

