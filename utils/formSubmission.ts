import { GOOGLE_SCRIPT_URL } from '../config';

export const submitToGoogleSheet = async (formData: FormData, formName: string): Promise<boolean> => {
  // Check if the user has configured the URL
  if (GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_SCRIPT_URL" || !GOOGLE_SCRIPT_URL) {
    console.error("Missing Google Script URL. Please update config.ts");
    alert("Developer Error: Google Script URL is not configured in config.ts");
    return false;
  }

  // Add standard metadata
  formData.append("form_source", formName);
  formData.append("submitted_at", new Date().toLocaleString());

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors" // Required for Google Apps Script
    });
    return true;
  } catch (error) {
    console.error("Form Submission Error:", error);
    return false;
  }
};