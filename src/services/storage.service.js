require("dotenv").config()
const ImageKit = require("imagekit");


const imagekit = new ImageKit({
    publicKey: "public_xDHdjxcsFUNwD+WGaLdfTrul6Xc=",
    privateKey: process.env.IMAGE_KIT_PRIVATEKEY,
    urlEndpoint: "https://ik.imagekit.io/sameera1408"
});

async function uploadFile(buffer) {
    return await imagekit.upload({
        file: buffer,
        fileName: "image.jpg"
    });
}

module.exports = uploadFile;