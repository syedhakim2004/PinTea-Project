export const preloadImages = (
    frameCount: number,
    getPath: (index: number) => string
): Promise<HTMLImageElement[]> => {
    const images: HTMLImageElement[] = [];
    const promises: Promise<void>[] = [];

    for (let i = 0; i < frameCount; i++) {
        images[i] = new Image();
        const promise = new Promise<void>((resolve, reject) => {
            images[i].onload = () => resolve();
            images[i].onerror = () => reject(new Error(`Failed to load image at index ${i}`));
            images[i].src = getPath(i);
        });
        promises.push(promise);
    }

    // To prevent the entire app from hanging if one frame drops,
    // we can use Promise.allSettled and only return successfully loaded images.
    // For standard reliable preloading, we stick to Promise.all.
    return Promise.all(promises).then(() => images);
};
