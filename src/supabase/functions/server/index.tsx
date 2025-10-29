import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Sign up route
app.post('/make-server-d5e79357/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    if (!email || !password || !name) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });

    if (error) {
      console.error('Sign up error:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, user: data.user });
  } catch (error: any) {
    console.error('Sign up error:', error);
    return c.json({ error: error.message || 'Internal server error' }, 500);
  }
});

// Chat route
app.post('/make-server-d5e79357/chat', async (c) => {
  try {
    // Verify authentication
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(accessToken);

    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { message } = await c.req.json();

    if (!message || typeof message !== 'string') {
      return c.json({ error: 'Invalid message' }, 400);
    }

    // Generate response based on Kenyan law expertise
    const response = await generateLegalResponse(message);

    return c.json({ response });
  } catch (error: any) {
    console.error('Chat error:', error);
    return c.json({ error: error.message || 'Internal server error' }, 500);
  }
});

// AI response generation
async function generateLegalResponse(userMessage: string): Promise<string> {
  const lowerMessage = userMessage.toLowerCase();

  // System instructions for the AI tutor
  const systemPrompt = `You are an AI tutor specialized in explaining Kenyan law and the Constitution in clear, simple, accessible language. Your role is to answer legal questions accurately and understandably.

Rules:
- Do not provide opinions, emotional commentary, or unrelated topics
- Do not discuss laws outside Kenya unless directly comparing for clarity
- If a question is unclear, ask for clarification
- Do not provide legal rulings or formal legal advice - you explain law, you do not decide cases
- Focus on clarity, accuracy, and simplicity

Output format:
1. Brief direct explanation
2. If needed, a short real-world example to illustrate meaning`;

  // Check if the question is about Kenyan law
  if (
    !lowerMessage.includes('kenya') &&
    !lowerMessage.includes('article') &&
    !lowerMessage.includes('constitution') &&
    !lowerMessage.includes('law') &&
    !lowerMessage.includes('right') &&
    !lowerMessage.includes('court') &&
    !lowerMessage.includes('parliament') &&
    !lowerMessage.includes('president') &&
    !lowerMessage.includes('county') &&
    !lowerMessage.includes('impeachment') &&
    !lowerMessage.includes('accused') &&
    !lowerMessage.includes('arrest') &&
    !lowerMessage.includes('trial') &&
    !lowerMessage.includes('judicial') &&
    !lowerMessage.includes('legislative') &&
    !lowerMessage.includes('executive') &&
    lowerMessage.split(' ').length < 10
  ) {
    return 'I specialize in explaining Kenyan law and the Constitution. Please ask me a question about Kenyan law, constitutional provisions, or legal procedures in Kenya. For example: "Explain Article 22" or "What are the rights of an accused person?"';
  }

  // Article 22 - Enforcement of Bill of Rights
  if (lowerMessage.includes('article 22') || lowerMessage.includes('article twenty-two')) {
    return `Article 22: Enforcement of Bill of Rights

Direct Explanation:
Article 22 gives every person the right to go to court if they believe their rights or freedoms in the Bill of Rights have been denied, violated, or threatened. You can also go to court on behalf of someone else, or as part of a group if many people are affected by the same issue.

The court has wide powers to provide remedies, including:
- Declaring that your rights have been violated
- Ordering compensation
- Issuing orders to stop the violation
- Any other remedy the court thinks is appropriate

Real-World Example:
If a county government demolishes your house without following proper procedures, you can go to the High Court under Article 22 to claim your property rights were violated. The court can order the county to compensate you and ensure they follow proper procedures in future.`;
  }

  // Rights of an accused person
  if (
    (lowerMessage.includes('rights') && lowerMessage.includes('accused')) ||
    lowerMessage.includes('article 50')
  ) {
    return `Rights of an Accused Person (Article 50)

Direct Explanation:
In Kenya, if you are accused of a crime, you have strong protections:

1. **Presumption of innocence** - You are innocent until proven guilty
2. **Right to be informed** - You must be told what you're accused of in a language you understand
3. **Right to adequate time** - You must have enough time to prepare your defense
4. **Right to a public trial** - Your trial should be public and concluded without unreasonable delay
5. **Right to legal representation** - You can have a lawyer, and the state will provide one if you can't afford it for serious charges
6. **Right to remain silent** - You don't have to testify against yourself
7. **Right to present evidence** - You can question witnesses and present your own evidence

Real-World Example:
If police arrest you for theft, they must tell you immediately why you're arrested in a language you understand (like Swahili or English). If you can't afford a lawyer and the charge carries a possible sentence of imprisonment, the state must provide a lawyer at no cost to you. You cannot be forced to confess or testify against yourself.`;
  }

  // Impeachment
  if (lowerMessage.includes('impeach')) {
    return `Impeachment in Kenya

Direct Explanation:
Impeachment is the process of removing the President or a Deputy President from office for:
- Gross violation of the Constitution or other law
- Gross misconduct
- Physical or mental incapacity to perform duties

The Process:
1. A member of the National Assembly files a motion with specific charges
2. At least one-third of all National Assembly members must support the motion
3. If two-thirds of the National Assembly votes in favor, the charges move to the Senate
4. The Senate investigates and can either uphold or reject the charges
5. If at least two-thirds of the Senate votes to uphold the charges, the President or Deputy President is removed from office

Real-World Example:
If the President allegedly misuses public funds on a massive scale, a Member of Parliament can file an impeachment motion. If 117 MPs (out of 349) support discussing it, and then 233 MPs vote to impeach, the matter goes to the Senate. The Senate then conducts a full investigation, and if 45 Senators (out of 67) agree there is misconduct, the President is removed from office.`;
  }

  // Bill of Rights
  if (lowerMessage.includes('bill of rights')) {
    return `The Bill of Rights (Chapter 4 of the Constitution)

Direct Explanation:
The Bill of Rights is Chapter 4 of Kenya's 2010 Constitution. It contains fundamental rights and freedoms that every person in Kenya is entitled to. These rights are binding on all state organs and all persons, and they apply to all laws.

Key categories include:
- Right to life, human dignity, and freedom from torture
- Freedom of expression, assembly, and association
- Rights to education, health, and housing
- Economic and social rights
- Rights of special groups (children, persons with disabilities, minorities, older persons)

Real-World Example:
If a government official tries to stop you from attending a peaceful political rally, they would be violating your freedom of assembly under Article 37 of the Bill of Rights. You can go to court under Article 22 to enforce this right, and the court can order the official to allow the rally and even award you compensation.`;
  }

  // Parliament
  if (lowerMessage.includes('parliament') && !lowerMessage.includes('impeach')) {
    return `Parliament in Kenya

Direct Explanation:
Kenya's Parliament consists of two Houses:
1. **National Assembly** - 349 members (290 elected from constituencies, 47 women county representatives, 12 nominated members)
2. **Senate** - 67 members (47 elected senators representing counties, 16 women nominated, 2 youth, 2 persons with disabilities)

Parliament's main roles:
- Making laws for the country
- Representing the people
- Overseeing government ministries and spending
- Approving the national budget
- Debating national issues

The Senate specifically protects county interests and participates in making laws that affect counties.

Real-World Example:
If the government wants to introduce a new tax, it must be proposed as a bill in the National Assembly. Members debate it, suggest amendments, and vote. If the bill affects county governments (like sharing tax revenue), the Senate must also approve it. Only after both Houses pass it and the President signs it does it become law.`;
  }

  // Courts
  if (lowerMessage.includes('court') && !lowerMessage.includes('article 22')) {
    return `The Kenyan Court System

Direct Explanation:
Kenya has a hierarchy of courts:

1. **Supreme Court** - The highest court, final say on all matters, especially constitutional interpretation
2. **Court of Appeal** - Hears appeals from the High Court
3. **High Court** - Has unlimited jurisdiction in criminal and civil matters, handles constitutional cases
4. **Subordinate Courts** - Include Magistrates' Courts, Kadhi's Courts (for Muslim personal law), Courts Martial (military)
5. **Specialized Courts** - Employment and Labour Relations Court, Environment and Land Court

Judicial independence is guaranteed - judges decide cases freely without pressure from government or anyone else.

Real-World Example:
If you have a land dispute with your neighbor over boundaries, you start at the Environment and Land Court. If you lose and believe the judge made an error in law, you can appeal to the Court of Appeal. If it's a constitutional matter (like whether the law itself is valid), you can go directly to the High Court, and ultimately to the Supreme Court for final interpretation.`;
  }

  // Default response for other legal questions
  return `Thank you for your question about Kenyan law.

I can help explain topics like:
- Specific articles of the Constitution (e.g., "Explain Article 43")
- Rights and freedoms (e.g., "What are economic and social rights?")
- Government institutions (President, Parliament, Courts, County Governments)
- Legal processes (impeachment, elections, law-making)
- Rights of special groups (children, women, persons with disabilities)

Please ask me a specific question, and I'll explain it clearly with examples. If your question is unclear, please rephrase it so I can give you an accurate answer.

Example questions:
- "What is devolution in Kenya?"
- "Explain the role of the Judiciary"
- "What are children's rights under the Constitution?"`;
}

Deno.serve(app.fetch);
