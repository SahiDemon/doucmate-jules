import Tesseract from 'tesseract.js';

export const extractText = async (imageUri) => {
  try {
    const { data: { text } } = await Tesseract.recognize(
      imageUri,
      'eng',
      {
        logger: m => console.log(m),
      }
    );
    return text;
  } catch (err) {
    console.error(err);
    return null;
  }
};
