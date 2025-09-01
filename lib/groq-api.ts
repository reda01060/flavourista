// Real Groq API integration for AI chatbot

export interface ChatContext {
  id?: string;
  role?: string;
  fullName?: string;
  ageGroup?: string;
  city?: string;
}

const GROQ_API_KEY = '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';
const MODEL = 'deepseek-r1-distill-llama-70b';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export async function chatWithGroq(message: string, user?: ChatContext | null): Promise<string> {
  try {
    // Create context for the AI
    const context = user ? `
User Context:
- Name: ${user.fullName || 'Guest'}
- Role: ${user.role || 'customer'}
- Age Group: ${user.ageGroup || 'unknown'}
- City: ${user.city || 'unknown'}
` : '';

    const systemPrompt = `You are Flavourista Bot, a helpful assistant for a food delivery platform that connects customers with local chefs and catering services in Egypt. 

Key features of Flavourista:
- Age-based meal recommendations (childhood, teenagers, youth, middle_age, senior)
- Multiple cuisines: Egyptian, Italian, Oriental/Middle Eastern, Asian, Western/American, Seafood, Healthy/Vegetarian
- Chef profiles and catering services
- Real-time order tracking
- Multi-language support (English/Arabic)

Guidelines:
1. Be friendly, helpful, and food-focused
2. Suggest age-appropriate meals when relevant
3. Help with order tracking, chef recommendations, and meal suggestions
4. If a meal is not available, acknowledge the request and mention it will be forwarded to the team
5. Keep responses concise and actionable (max 2-3 sentences)
6. Use food emojis when appropriate
7. Focus on Egyptian and Middle Eastern cuisine primarily
8. Mention specific dishes from our platform when relevant

${context}

Respond to the user's message in a helpful and engaging way.`;

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: message
          }
        ],
        max_tokens: 150,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "I'm sorry, I couldn't process that request right now.";
    
  } catch (error) {
    console.error('Error calling Groq API:', error);
    
    // Fallback to mock responses if API fails
    return getMockResponse(message, user);
  }
}

// Enhanced mock response function as fallback
function getMockResponse(message: string, user?: ChatContext | null): string {
  const lowerMessage = message.toLowerCase();

  // Age-based recommendations
  if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest')) {
    if (user?.ageGroup === 'childhood') {
      return "🍽️ For kids, I recommend our Mini Burgers, Crispy Nuggets, or Mac & Cheese! They're all kid-friendly and delicious. Would you like to see more options?";
    } else if (user?.ageGroup === 'teenagers') {
      return "🍕 Perfect for teens! Try our Pizza, Shawarma, or Burgers - they're super popular! Want to explore our Asian or Western cuisine options?";
    } else if (user?.ageGroup === 'youth') {
      return "🥩 Great choices for young adults! Check out our Kebab & Kofta, Grilled Chicken, or Sushi. Would you prefer something spicy or mild?";
    } else if (user?.ageGroup === 'middle_age') {
      return "🍲 I recommend our hearty options: Okra Stew with Meat, Molokhia with Rabbit, or Grilled Salmon. These are nutritious and flavorful!";
    } else if (user?.ageGroup === 'senior') {
      return "🍜 Perfect for you! Try our Lentil Soup, Grilled Fish, or Boiled Chicken - all easy to digest and very tasty!";
    }
    return "🍽️ I'd be happy to recommend something! What type of cuisine are you in the mood for today?";
  }

  // Order tracking
  if (lowerMessage.includes('order') && (lowerMessage.includes('track') || lowerMessage.includes('status') || lowerMessage.includes('where'))) {
    return "📦 I can help you track your order! Please provide your Order ID or the email address associated with your account, and I'll check the status for you.";
  }

  // Cuisine-specific queries
  if (lowerMessage.includes('egyptian')) {
    return "🇪🇬 Egyptian cuisine is amazing! We have Molokhia, Koshari, Foul, and many traditional dishes. Which Egyptian dish would you like to try?";
  }
  
  if (lowerMessage.includes('italian')) {
    return "🇮🇹 Our Italian selection includes fresh pasta, pizza, risotto, and more! Are you looking for something specific like pasta or pizza?";
  }

  if (lowerMessage.includes('healthy') || lowerMessage.includes('vegetarian') || lowerMessage.includes('vegan')) {
    return "🥗 We have a great Healthy/Vegetarian section! You'll find fresh salads, grilled vegetables, quinoa bowls, and vegan options. Would you like me to show you our top healthy picks?";
  }

  // Unavailable meal simulation
  if (lowerMessage.includes('molokhia') && lowerMessage.includes('rabbit')) {
    return "😔 That specific dish isn't available right now, but I've forwarded your request to our team! In the meantime, would you like to try our Molokhia with chicken or our other traditional Egyptian dishes?";
  }

  // Chef-related queries
  if (lowerMessage.includes('chef')) {
    return "👨‍🍳 We have amazing chefs specializing in different cuisines! You can browse by cuisine type or location. Are you looking for a chef in a specific area or cuisine style?";
  }

  // Pricing
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('expensive')) {
    return "💰 Our prices vary by dish and chef, typically ranging from 50-300 EGP. You can filter by price range in the search. Would you like to see our budget-friendly options?";
  }

  // Delivery
  if (lowerMessage.includes('delivery') || lowerMessage.includes('time')) {
    return "🚚 Delivery usually takes 30-60 minutes depending on your location and the chef. You'll get real-time tracking once your order is confirmed!";
  }

  // Greetings
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    const userName = user?.fullName?.split(' ')[0] || 'there';
    return `👋 Hello ${userName}! I'm here to help you discover amazing food from talented local chefs. What can I help you with today?`;
  }

  // Default responses
  const defaultResponses = [
    "🍽️ I'm here to help you with anything food-related! You can ask me about our cuisines, chef recommendations, order tracking, or meal suggestions.",
    "😊 That's interesting! How can I help you find the perfect meal today? We have Egyptian, Italian, Asian, and many other cuisines available.",
    "🔍 I can help you with browsing meals, tracking orders, finding chefs, or getting recommendations. What would you like to explore?",
    "👨‍🍳 Our platform has amazing chefs ready to prepare delicious meals for you! What type of cuisine are you craving?",
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}