export type MessageRole = "user" | "assistant";

export interface NormalizedMessage {
  role: MessageRole;
  content: string;
  timestamp?: string;
}

export type SourcePlatform = "chatgpt" | "claude" | "manual";

export interface AdapterSuccess {
  ok: true;
  platform: SourcePlatform;
  title?: string;
  messages: NormalizedMessage[];
}

export interface AdapterFailure {
  ok: false;
  code:
    | "EXPIRED_OR_PRIVATE"
    | "BLOCKED"
    | "PARSE_FAILED"
    | "EMPTY_CONVERSATION";
  error: string;
}

export type AdapterResult = AdapterSuccess | AdapterFailure;
