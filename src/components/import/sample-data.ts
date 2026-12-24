import type { NormalizedMessage } from "@/lib/adapters/types";

export const SAMPLE_CONVERSATION: NormalizedMessage[] = [
  {
    role: "user",
    content: "Can you help me with a hackathon project idea?",
    timestamp: "Sep 19, 2026 10:14 PM",
  },
  {
    role: "assistant",
    content:
      "Sure! Here are some unique hackathon project ideas:\n\n1. AI-powered study buddy\n2. Conversation importer for all AI platforms\n3. Virtual herbal garden\n4. Local-first meeting decision tracker",
    timestamp: "Sep 19, 2026 10:14 PM",
  },
  {
    role: "user",
    content: "Tell me more about the conversation importer idea.",
    timestamp: "Sep 19, 2026 10:15 PM",
  },
  {
    role: "assistant",
    content:
      "The conversation importer can:\n- Take a shared link from ChatGPT or Claude\n- Extract the full conversation\n- Convert it to clean context\n- Allow download as .md or .json\n- Help you continue the chat in any AI platform\n\nIt would be super useful for students, developers, and researchers.",
    timestamp: "Sep 19, 2026 10:16 PM",
  },
  {
    role: "user",
    content: "That sounds great! Can you help me design the UI?",
    timestamp: "Sep 19, 2026 10:17 PM",
  },
];
