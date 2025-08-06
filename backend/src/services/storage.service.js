import ImageKit from "imagekit";
import dotenv from "dotenv"

dotenv.config();

var imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_ENDPOINT_URL
});

export function uploadAudio(file) {
    return new Promise((resolve, reject) => {
        imagekit.upload({
            file: file,
            folder: "sound-stream-recording",
            fileName: `audio-${Date.now()}.mp3`,
        }, (error, result) => {
            if (error) {
                reject(error);
            } else {
                resolve(result);
            }
        })
    })
}

export function uploadImage(file) {
    return new Promise((resolve, reject) => {
        imagekit.upload({
            file: file,
            folder: "sound-stream-covers",
            fileName: `cover-${Date.now()}.jpg`,
            transformation: [{ 
                width: 500,
                height: 500,
                crop: "at_max"
            }]
        }, (error, result) => {
            if (error) {
                reject(error);
            } else {
                resolve(result);
            }
        })
    })
}
