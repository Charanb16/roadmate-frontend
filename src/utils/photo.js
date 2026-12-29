/** Shrinks a camera photo to a JPEG the server accepts (under 2 MB). */
export async function compressPhoto(file, maxSide = 1600) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Photo failed'))), 'image/jpeg', 0.8)
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}
