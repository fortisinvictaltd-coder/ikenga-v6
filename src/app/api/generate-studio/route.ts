import { NextResponse } from 'next/server';
import { callAI, ALL_PLATFORMS } from '@/lib/ai-client';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const platforms = data.platforms && data.platforms.length > 0 ? data.platforms : ALL_PLATFORMS;
    
    const aiResponse = await callAI(`Topic: ${data.topic || 'General'}\nPlatforms: ${JSON.stringify(platforms)}`);

    let generatedContent;
    try {
      generatedContent = JSON.parse(aiResponse);
      if (generatedContent.error) throw new Error(generatedContent.error);
    } catch (parseError) {
      console.error('AI returned non-JSON:', aiResponse);
      // Fallback content for all 18 platforms if AI fails
      generatedContent = {};
      ALL_PLATFORMS.forEach(p => {
        generatedContent[p] = `Building world-class systems with IKENGA on ${p}. (Fallback)`;
      });
    }

    return NextResponse.json({ success: true, content: generatedContent });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message || 'Generation failed' }, { status: 500 });
  }
}
