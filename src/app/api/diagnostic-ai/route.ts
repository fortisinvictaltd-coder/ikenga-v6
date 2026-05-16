import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { question } = await req.json();
    
    // In a real implementation, you would call OpenAI here
    // const response = await openai.chat.completions.create({...})
    
    // Mock responses for now
    let answer = "As the IKENGA Diagnostic AI, I'm here to help you explore Igbo culture. ";
    let sources: string[] = [];

    const lowerQ = question.toLowerCase();
    
    if (lowerQ.includes('remy ilona')) {
      answer += "Dr. Remy Ilona is a pioneering scholar from Oba, Anambra State, known for his work on Igbo-Hebrew comparative linguistics and the civilisational nature of the Igbo people.";
      sources = ["Igbo Philosophy: A Civilisation Not a Tribe", "Dr. Remy Ilona Legend Card"];
    } else if (lowerQ.includes('knowledge')) {
      answer += "The Igbo word for knowledge is 'Amamihe'. It encompasses both intellectual understanding and wisdom.";
      sources = ["Igbo Language Module", "Traditional Epistemology Series"];
    } else if (lowerQ.includes('ahiajoku')) {
      answer += "The Ahiajoku Lecture series is a prestigious academic forum founded in 1979 in Imo State to explore Igbo cultural identity and scholarship.";
      sources = ["Ahiajoku Lecture Archive (1979-2023)"];
    } else {
      answer += "That's an interesting question about Igbo heritage. I'm currently in diagnostic mode, but you can find more details in the Knowledge Hub sections on Legends and Lectures.";
      sources = ["IKENGA Knowledge Hub"];
    }

    return NextResponse.json({ answer, sources });
  } catch (error) {
    console.error('Diagnostic AI Error:', error);
    return NextResponse.json({ error: 'Failed to process question' }, { status: 500 });
  }
}
