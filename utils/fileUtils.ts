
/**
 * Converts a File object to a base64 encoded string, without the data URL prefix.
 * @param file The file to convert.
 * @returns A promise that resolves with the base64 string.
 */
export const toBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            // result is in the format "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ..."
            // We need to extract just the base64 part
            const base64Data = result.split(',')[1];
            if (base64Data) {
                resolve(base64Data);
            } else {
                reject(new Error("Could not extract base64 data from file."));
            }
        };
        reader.onerror = (error) => reject(error);
    });
};
