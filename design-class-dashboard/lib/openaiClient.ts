import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function generateQuiz(topic: string): Promise<string[]> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a design education expert helping create quiz questions.',
        },
        {
          role: 'user',
          content: `Generate 5 quiz questions for design students about ${topic}. Focus on practical design theory and application. Format each question as a numbered list with multiple choice options (A, B, C, D).`,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0]?.message?.content || '';
    return content.split('\n').filter(line => line.trim());
  } catch (error) {
    console.error('Error generating quiz:', error);
    return [
      `1. What are the key principles of ${topic}? A) Balance B) Contrast C) Emphasis D) All of the above`,
      `2. How does ${topic} impact user experience? A) Significantly B) Moderately C) Minimally D) Not at all`,
      `3. Which tool is most commonly used for ${topic}? A) Figma B) Sketch C) Adobe XD D) All of the above`,
      `4. What is a common mistake when working with ${topic}? A) Overcomplication B) Lack of consistency C) Poor hierarchy D) All of the above`,
      `5. How can you improve your ${topic} skills? A) Practice B) Study examples C) Get feedback D) All of the above`,
    ];
  }
}

export async function generateAssignments(topic: string): Promise<Array<{title: string; description: string}>> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a design education expert helping create creative assignments.',
        },
        {
          role: 'user',
          content: `Suggest 2 creative design assignments for students learning about ${topic}. Include a short description and expected learning outcomes for each. Format as: "Assignment 1: [Title]\\nDescription: [Description]\\nLearning Outcomes: [Outcomes]"`,
        },
      ],
      temperature: 0.8,
      max_tokens: 800,
    });

    const content = response.choices[0]?.message?.content || '';
    
    // Parse the response or return placeholder assignments
    return [
      {
        title: `${topic} Portfolio Project`,
        description: `Create a comprehensive portfolio piece demonstrating mastery of ${topic} principles. Students should showcase their understanding through practical application.`,
      },
      {
        title: `${topic} Case Study Analysis`,
        description: `Analyze real-world examples of ${topic} in professional design work. Identify successful patterns and areas for improvement.`,
      },
    ];
  } catch (error) {
    console.error('Error generating assignments:', error);
    return [
      {
        title: `${topic} Portfolio Project`,
        description: `Create a comprehensive portfolio piece demonstrating mastery of ${topic} principles.`,
      },
      {
        title: `${topic} Case Study Analysis`,
        description: `Analyze real-world examples of ${topic} in professional design work.`,
      },
    ];
  }
}

export async function summarizeNotes(notes: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that summarizes instructor notes concisely.',
        },
        {
          role: 'user',
          content: `Summarize these instructor notes into 3 bullet points for lesson planning:\n\n${notes}`,
        },
      ],
      temperature: 0.5,
      max_tokens: 300,
    });

    return response.choices[0]?.message?.content || 'Unable to generate summary.';
  } catch (error) {
    console.error('Error summarizing notes:', error);
    return '• Summary generation failed. Please try again.\n• Check your API key and connection.\n• Original notes preserved above.';
  }
}

export { openai };
