export const APP_CONFIG = {
  name: "Kontext",
  githubUrl:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/saurabhhdev/kontext",
  maxImportUrlLength: 2048,
  maxFetchBytes: 2 * 1024 * 1024, // 2 MB
  fetchTimeoutMs: 10000,
  maxMessagesForGeneration: 120,
  maxTotalCharsForGeneration: 60000,
} as const;
