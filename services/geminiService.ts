
import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateProfessionalImage(
  base64ImageData: string,
  mimeType: string,
  profession: string
): Promise<string> {
  const model = 'gemini-2.5-flash-image-preview';

  const prompt = `Please transform this person into a professional ${profession}. 
  Change their clothes and the background to match the specified profession. 
  Crucially, you MUST keep their face and all facial features exactly the same as in the original photo.
  Do not alter the person's face.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        // Must include both Modality.IMAGE and Modality.TEXT for this model
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    // Find the image part in the response
    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

    if (imagePart && imagePart.inlineData) {
      const newBase64Data = imagePart.inlineData.data;
      const newMimeType = imagePart.inlineData.mimeType;
      return `data:${newMimeType};base64,${newBase64Data}`;
    } else {
      // Check for safety ratings or other reasons for no image
      const rejectionReason = response.candidates?.[0]?.finishReason;
      const safetyRatings = response.candidates?.[0]?.safetyRatings;
      console.error("API Response did not contain an image.", {rejectionReason, safetyRatings});
      throw new Error(`The AI could not generate an image. Reason: ${rejectionReason || 'Unknown'}. Please try a different image or prompt.`);
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate image. The API call failed.");
  }
}
