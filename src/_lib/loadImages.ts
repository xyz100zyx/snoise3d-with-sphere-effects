export const loadImages = async (imagesPath: string[]) => {
  try {
    const result: HTMLImageElement[] = await new Promise((resolve) => {
      const images: HTMLImageElement[] = [];
      
      for (let i = 0; i < imagesPath.length; i++) {
        const image = new Image();
        image.src = imagesPath[i];

        image.onerror = (e) => {
          throw Error("image path " + imagesPath[i] + " not loaded(err obj parsed:" + JSON.stringify(e) + ')');
        };

        image.onload = () => {
          images[i] = image;

          if (images.length === imagesPath.length) {
            resolve(images);
          } 
        };
      }
    });

    return result;
  } catch (e: unknown) {
    alert("Image Loading Error:" + String(e));

    return [];
  }
};
