const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

function uploadBuffer(buffer, filename) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({
      folder: "skillbridge/resumes",
      resource_type: "raw",
      public_id: `${Date.now()}-${filename.replace(/\.[^.]+$/, "").replace(/[^a-z0-9-_]/gi, "-")}`
    }, (error, result) => error ? reject(error) : resolve(result));
    stream.end(buffer);
  });
}

module.exports = { uploadBuffer, cloudinary };
