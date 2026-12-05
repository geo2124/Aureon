import { useEffect, useRef, useState } from "react";
import type { UIMessage } from "ai";
import { Mic, Volume2, ArrowUp, X, Square } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { streamAureonResponse } from "@/services/aureonAgent";
import { simulateListening, simulateVoiceOutput } from "@/services/voiceEngine";
import portrait from "@/assets/aureon-portrait.asset.json";
const greeting: UIMessage = {
  id: "welcome",
  role: "assistant",
  parts: [
    {
      type: "text",
      text: "I’m Aureon. Let’s look beyond the footage. What would you like to explore?",
    },
  ],
};
export function AgentDrawer({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [messages, setMessages] = useState<UIMessage[]>([greeting]);
  const [status, setStatus] = useState<"ready" | "submitted" | "streaming" | "error">("ready");
  const [voice, setVoice] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const runRef = useRef(0);
  useEffect(() => {
    if (open) setTimeout(() => textRef.current?.focus(), 100);
  }, [open]);
  const stop = () => {
    runRef.current++;
    setStatus("ready");
    setListening(false);
    setSpeaking(false);
    textRef.current?.focus();
  };
  const send = async (text: string) => {
    if (!text.trim() || status === "submitted" || status === "streaming") return;
    const run = ++runRef.current;
    const user: UIMessage = {
      id: crypto.randomUUID(),
      role: "user",
      parts: [{ type: "text", text }],
    };
    const history = [...messages, user];
    setMessages(history);
    setStatus("submitted");
    textRef.current?.focus();
    const id = crypto.randomUUID();
    let result = "";
    try {
      for await (const chunk of streamAureonResponse(history)) {
        if (run !== runRef.current) return;
        result += chunk;
        setStatus("streaming");
        setMessages([
          ...history,
          { id, role: "assistant", parts: [{ type: "text", text: result }] },
        ]);
      }
      setStatus("ready");
      if (voice) {
        setSpeaking(true);
        await simulateVoiceOutput(result);
        if (run === runRef.current) setSpeaking(false);
      }
      textRef.current?.focus();
    } catch {
      setStatus("error");
    }
  };
  const talk = async () => {
    if (listening) {
      stop();
      return;
    }
    const run = ++runRef.current;
    setListening(true);
    const text = await simulateListening();
    if (run !== runRef.current) return;
    setListening(false);
    await send(text);
  };
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="agent-sheet flex flex-col [&>button]:hidden"
        aria-describedby="agent-description"
      >
        <div className="flex items-center justify-between border-b border-border p-6">
          <div className="flex items-center gap-4">
            <img
              className={`agent-avatar ${listening ? "listening" : ""}`}
              src={portrait.url}
              alt="Aureon"
            />
            <div>
              <SheetTitle className="text-base font-medium">Aureon in person</SheetTitle>
              <SheetDescription id="agent-description" className="mt-1 text-xs">
                <span className="status-dot mr-2" />
                Aureon — Online
              </SheetDescription>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close conversation"
            onClick={() => onOpenChange(false)}
          >
            <X />
          </Button>
        </div>
        <div className="flex items-center justify-between px-6 py-4">
          <span className="eyebrow">VOS / CONVERSATIONAL INTERFACE</span>
          <span className="text-[9px] text-muted-foreground">SIMULATED</span>
        </div>
        <Conversation>
          <ConversationContent className="px-6">
            {messages.map((message) => (
              <Message key={message.id} from={message.role}>
                <MessageContent>
                  {message.parts.map((part, index) =>
                    part.type === "text" ? (
                      <MessageResponse key={index}>{part.text}</MessageResponse>
                    ) : null,
                  )}
                </MessageContent>
              </Message>
            ))}
            {status === "submitted" && <Shimmer>Considering your question…</Shimmer>}
            {status === "error" && (
              <p className="text-sm text-destructive">
                The mock response could not finish. Please try again.
              </p>
            )}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
        {messages.length === 1 && (
          <div className="flex flex-col gap-2 px-6 py-5">
            {[
              "Introduce yourself",
              "How do you integrate into live sports?",
              "Show me a broadcast demo",
            ].map((prompt) => (
              <Button
                key={prompt}
                variant="outline"
                className="h-auto justify-start whitespace-normal py-3 text-xs font-normal"
                onClick={() => void send(prompt)}
              >
                {prompt}
                <ArrowUp className="ml-auto rotate-45" />
              </Button>
            ))}
          </div>
        )}
        <div className="border-t border-border p-6">
          <div
            className={`waveform ${speaking || listening ? "active" : ""} ${listening ? "listening" : ""}`}
            aria-label={
              listening ? "Simulated listening" : speaking ? "Simulated speaking" : "Voice idle"
            }
          >
            {Array.from({ length: 23 }, (_, i) => (
              <span key={i} />
            ))}
          </div>
          <div className="mb-4 flex items-center justify-between">
            <Button
              variant="gold"
              size="sm"
              disabled={status !== "ready"}
              onClick={() => void talk()}
            >
              {listening ? <Square /> : <Mic />}
              {listening ? "Listening…" : "Talk"}
            </Button>
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <Volume2 size={14} />
              Voice output
              <Switch checked={voice} onCheckedChange={setVoice} aria-label="Voice output" />
            </label>
          </div>
          <PromptInput onSubmit={({ text }) => send(text)}>
            <PromptInputTextarea
              ref={textRef}
              aria-label="Message Aureon"
              placeholder="Ask Aureon…"
            />
            <PromptInputFooter className="justify-end">
              <PromptInputSubmit status={status} onStop={stop}>
                <ArrowUp />
              </PromptInputSubmit>
            </PromptInputFooter>
          </PromptInput>
          <p className="mt-3 text-center text-[10px] text-muted-foreground">
            Concept experience · No audio recorded or played
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
