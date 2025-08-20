import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const generateMicrositeContent = async (topic, competitorUrl) => {
  try {
    const prompt = `
      Generate comprehensive content for a marketing microsite about "${topic}".
      ${competitorUrl ? `Use this competitor URL for inspiration: ${competitorUrl}` : ''}
      
      Create content for:
      1. Homepage (hero section, features, benefits)
      2. About page
      3. Contact page
      4. Two additional pages (features/services and blog/resources)
      
      Make the content SEO-optimized, engaging, and professional.
      Format each page in MDX (Markdown with JSX) format.
      
      Return a JSON object with the following structure:
      {
        "homepage": "MDX content for homepage",
        "about": "MDX content for about page", 
        "contact": "MDX content for contact page",
        "pages": [
          {
            "title": "Page Title",
            "slug": "page-slug",
            "content": "MDX content"
          }
        ]
      }
    `

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert content creator and web developer specializing in marketing microsites. Generate high-quality, SEO-optimized content in MDX format.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 4000
    })

    const content = completion.choices[0].message.content
    
    // Try to parse JSON from the response
    try {
      return JSON.parse(content)
    } catch (parseError) {
      // If parsing fails, return a structured response
      return {
        homepage: `# Welcome to ${topic}\n\n${content}`,
        about: `# About ${topic}\n\nLearn more about our mission and services.`,
        contact: `# Contact Us\n\nGet in touch with our team.`,
        pages: [
          {
            title: 'Features',
            slug: 'features',
            content: `# Features\n\nDiscover what makes ${topic} special.`
          },
          {
            title: 'Blog',
            slug: 'blog',
            content: `# Blog\n\nRead our latest insights about ${topic}.`
          }
        ]
      }
    }
  } catch (error) {
    console.error('Error generating content:', error)
    throw new Error('Failed to generate content. Please try again.')
  }
}

export const analyzeCompetitor = async (url) => {
  try {
    const prompt = `
      Analyze this competitor website: ${url}
      
      Provide insights about:
      1. Key features and value propositions
      2. Content structure and navigation
      3. Target audience
      4. SEO keywords and topics
      5. Suggestions for competitive advantages
      
      Return actionable insights for creating a competing microsite.
    `

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a competitive analysis expert specializing in web marketing and SEO strategy.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.5,
      max_tokens: 2000
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('Error analyzing competitor:', error)
    throw new Error('Failed to analyze competitor. Please try again.')
  }
}