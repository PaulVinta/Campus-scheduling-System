import { GoogleGenAI } from "@google/genai";

export const generateAttendanceSummary = async (attendanceData: { date: string, present: number, absent: number }[]): Promise<string> => {
  // This check is for the development environment.
  // In a real deployment, the API key should be set as an environment variable.
  if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Returning mock data.");
    return new Promise(resolve => setTimeout(() => resolve("This is a mock AI summary. The attendance trend shows a high presence rate, but there was a slight dip mid-week. It would be beneficial to investigate the reasons for absences on that particular day to offer support to students who may need it. Overall, engagement seems strong."), 1000));
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `
      Analyze the following daily attendance data for a class.
      Data: ${JSON.stringify(attendanceData)}
      
      Provide a brief, insightful summary (2-3 sentences) of the attendance trend. 
      Identify any patterns or anomalies.
      Conclude with one actionable suggestion for the teacher or administrator to improve student attendance or engagement.
      Format the output as a single paragraph of plain text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating summary with Gemini API:", error);
    return "An error occurred while generating the AI summary. Please check the console for details.";
  }
};
