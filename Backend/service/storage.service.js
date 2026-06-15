const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATEKEY,
});

async function uploadFile(buffer) {
  const result = await client.files.upload({
    file: await toFile(buffer, "image.jpg"),
    fileName: "image.jpg",
  });

  return result;
}

module.exports = { uploadFile };
