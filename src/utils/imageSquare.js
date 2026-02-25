/**
 * Utility to crop and resize an image to a square shape using HTML5 Canvas
 * @param {string} dataUrl - The original image data URL
 * @param {number} size - The target size (size x size)
 * @returns {Promise<string>} - A promise that resolves to the square data URL
 */
export const resizeToSquare = (dataUrl, size = 512) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      // Calculate crop dimensions
      let sourceX, sourceY, sourceWidth, sourceHeight;
      if (img.width > img.height) {
        sourceHeight = img.height;
        sourceWidth = img.height;
        sourceX = (img.width - img.height) / 2;
        sourceY = 0;
      } else {
        sourceWidth = img.width;
        sourceHeight = img.width;
        sourceX = 0;
        sourceY = (img.height - img.width) / 2;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, size, size);
      
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.src = dataUrl;
  });
};

export const readFileAsDataURL = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};
