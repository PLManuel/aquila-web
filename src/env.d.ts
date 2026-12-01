// Umami tracker (loaded only when PUBLIC_UMAMI_ID is set), see src/layouts/Base.astro.
interface Window {
  umami?: {
    track(event: string, data?: Record<string, string | number>): void;
  };
}
