/** Mock voice adapter: deliberately requests no microphone permissions and makes
 * no TTS calls. Replace these functions with Gemini Live / TTS on handoff. */
export async function simulateListening(): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 2400));
  return "How do you integrate into live sports?";
}
export async function simulateVoiceOutput(_text: string): Promise<void> {
  // Animated speaking state only; no synthetic audio is played in this mock.
  await new Promise((resolve) => setTimeout(resolve, 2300));
}
