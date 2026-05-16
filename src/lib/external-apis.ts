/**
 * IKENGA External API Mock Library
 * 
 * This library provides mock implementations for the 14 external APIs
 * required to close the operational gaps.
 */

export const ExternalAPIs = {
  // 1. OpenAI (Diagnostic AI)
  openai: {
    chat: async (prompt: string) => {
      console.log(`[MOCK] Calling OpenAI with prompt: ${prompt}`);
      return "Mock AI response based on IKENGA cultural training data.";
    }
  },

  // 2. Google Custom Search (Primary sources)
  googleSearch: async (query: string) => {
    console.log(`[MOCK] Searching Google for: ${query}`);
    return [{ title: "Igbo Heritage Archive", url: "https://archive.org/igbo" }];
  },

  // 3. Wikipedia API (Fallback citations)
  wikipedia: async (title: string) => {
    console.log(`[MOCK] Fetching Wikipedia for: ${title}`);
    return { extract: "Summary of ${title} from Wikipedia archive." };
  },

  // 4. YouTube API (Lecture videos)
  youtube: async (query: string) => {
    console.log(`[MOCK] Searching YouTube for: ${query}`);
    return [{ videoId: "mock_vid_123", title: "Ahiajoku Lecture 1979" }];
  },

  // 5. Spotify/Apple Podcasts (Oral history)
  podcasts: async (query: string) => {
    console.log(`[MOCK] Searching Podcasts for: ${query}`);
    return [{ episodeId: "ep_456", title: "Oral History of Oba" }];
  },

  // 6. Cloudinary (Image optimization)
  cloudinary: (url: string) => {
    console.log(`[MOCK] Optimizing image: ${url}`);
    return url; // Return same URL in mock
  },

  // 7. Google Analytics (Usage tracking)
  analytics: (event: string, data: any) => {
    console.log(`[MOCK] Tracking event: ${event}`, data);
  },

  // 8. Resend (Email notifications)
  resend: async (to: string, subject: string, body: string) => {
    console.log(`[MOCK] Sending email to ${to}: ${subject}`);
    return { success: true };
  },

  // 9. Mapbox (Igbo cultural sites)
  mapbox: (location: string) => {
    console.log(`[MOCK] Geocoding location: ${location}`);
    return { lat: 6.45, lng: 7.50 }; // Coordinates for Igboland
  },

  // 10. Wikidata (Legend metadata)
  wikidata: async (id: string) => {
    console.log(`[MOCK] Fetching Wikidata for: ${id}`);
    return { claims: {} };
  },

  // 11. Internet Archive (Primary documents)
  internetArchive: async (query: string) => {
    console.log(`[MOCK] Searching Internet Archive: ${query}`);
    return [{ identifier: "igbo_manuscript" }];
  },

  // 12. Flickr (Historical photos)
  flickr: async (tags: string) => {
    console.log(`[MOCK] Searching Flickr for tags: ${tags}`);
    return [{ id: "photo_789", url: "https://flickr.com/mock" }];
  },

  // 13. Vimeo (Lecture recordings)
  vimeo: async (id: string) => {
    console.log(`[MOCK] Fetching Vimeo video: ${id}`);
    return { playerUrl: "https://player.vimeo.com/video/mock" };
  },

  // 14. GitHub API (Version tracking for wiki)
  github: async (path: string) => {
    console.log(`[MOCK] Fetching GitHub commits for: ${path}`);
    return [{ sha: "mock_sha", message: "Updated legend data" }];
  }
};
