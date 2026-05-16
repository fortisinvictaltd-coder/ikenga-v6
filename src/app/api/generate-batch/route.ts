import { NextResponse } from 'next/server';
import { callAI } from '@/lib/ai-client';

const PLATFORM_MODIFIERS: Record<string, string> = {
  Instagram: 'Visual-centric, use 5 emojis, vertical layout, 3 hashtags.',
  LinkedIn: 'Professional, industry-focused, line breaks, 2 hashtags max.',
  TikTok: 'Hook in first 3s, energetic, trending audio suggestions.',
  Twitter: 'Concise, punchy, under 280 chars, 2 hashtags.',
  Facebook: 'Engaging, question-based, community focus.',
  YouTube: 'High-energy intro, clear CTA, SEO-friendly description.',
  Pinterest: 'Aesthetic-driven, instructional, long-form vertical.',
  Snapchat: 'Casual, urgent, playful filters suggestion.',
  Thread: 'Conversational, part of a potential chain, intimate.',
  Reddit: 'Value-first, niche-specific, community-led, no fluff.',
  GoogleBusiness: 'Locally relevant, map-focused, clear contact info.',
  Mastodon: 'Community-centric, alt-text descriptions, niche hashtags.',
  Medium: 'Story-driven, long-form thoughts, analytical.',
  Substack: 'Personal, newsletter-style, exclusive feel.',
  Discord: 'Community ping, conversational, reaction-friendly.',
  Telegram: 'Broadcasting style, short update, link-heavy.',
  WhatsApp: 'Direct, personal, status-ready, emoji-driven.',
  Quora: 'Detailed, authoritative, solving a specific problem.'
};

export async function POST(request: Request) {
  try {
    const { topic, themes, mediaType, variation, platforms } = await request.json();

    const dailyThemes = themes || [
      'Educational / How-to',
      'Inspirational / Vision',
      'Case Study / Success Story',
      'Promotional / Offer',
      'Behind-the-Scenes / Culture',
      'User-Generated / Testimonial',
      'Curated / News'
    ];

    const results = [];
    const platformList = platforms || ['LinkedIn', 'Twitter', 'Instagram', 'Facebook', 'TikTok'];

    for (let day = 0; day < 7; day++) {
      const dayTheme = dailyThemes[day];
      
      const prompt = `Day ${day + 1}: ${dayTheme}. Topic: ${topic}. Variation: ${variation}%. Media: ${mediaType}. Platforms: ${platformList.join(', ')}`;
      const aiResponse = await callAI(prompt);

      let dayPostsContent;
      try {
        dayPostsContent = JSON.parse(aiResponse);
      } catch (e) {
        dayPostsContent = platformList.reduce((acc: any, p: string) => {
          acc[p] = `[${mediaType}] World-class ${dayTheme} content for ${p}. ${PLATFORM_MODIFIERS[p] || ''}`;
          return acc;
        }, {});
      }

      const dayPosts: any = { day: day + 1, theme: dayTheme, platforms: {} };
      for (const platform of platformList) {
        dayPosts.platforms[platform] = {
          content: dayPostsContent[platform] || `Generated ${dayTheme} for ${platform}`,
          mediaUrl: `https://pollinations.ai/p/${encodeURIComponent(topic + '-' + dayTheme + '-' + platform + '-' + mediaType)}`,
        };
      }
      results.push(dayPosts);
    }

    return NextResponse.json({ success: true, batch: results });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: 'Failed to generate batch' }, { status: 500 });
  }
}
