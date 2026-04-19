import OpenAI from 'openai';

function getClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: 'https://api.deepseek.com/v1',
  });
}

export async function POST(request: Request) {
  try {
    const { inputs } = await request.json();

    const prompt = `You are a world-class hydrologist and watershed management expert. Based on the following inputs, generate a comprehensive water usage analysis and watershed health monitoring report.

INPUTS:
${inputs}

Please provide your response in this exact format:

## 💧 Water Usage & Watershed Health Monitor

### Watershed Overview
[Overview of the watershed area and its water systems based on inputs]

### 📊 Water Usage Analysis

#### Agricultural Water Use
[Analysis of irrigation, livestock, and agricultural demands]

#### Municipal & Industrial Use
[Urban water consumption and industrial demands]

#### Environmental Flow Requirements
[Water needed to sustain ecosystems and wildlife]

### 🌊 Watershed Health Indicators

#### Water Quality Metrics
[BOD, dissolved oxygen, pH, turbidity, nutrient levels]

#### Biodiversity Health
[Aquatic species health and indicator organisms]

#### Riparian Zone Condition
[Health of riverbank and surrounding vegetation]

### ⚠️ Key Threats & Risks

#### Pollution Sources
[Agricultural runoff, sewage, industrial discharge]

#### Over-Extraction Issues
[Groundwater depletion, river flow reduction]

#### Climate Change Impacts
[Drought risk, changing precipitation patterns]

### 📊 Water Budget

#### Annual Water Availability
[Precipitation, surface water, groundwater recharge]

#### Demand vs. Supply Balance
[Supply-demand gap analysis]

### 🛠️ Watershed Management Plan

#### Immediate Actions (0-1 year)
[Quick water quality improvements and conservation]

#### Medium-Term Actions (1-5 years)
[Infrastructure improvements and restoration]

#### Long-Term Strategy (5-10 years)
[Systemic changes and climate adaptation]

### 💰 Cost-Benefit Analysis
[Investment requirements and expected returns]

### 📅 Monitoring Program

#### Sampling Locations
[Recommended water quality monitoring stations]

#### Parameters to Monitor
[What to test, how often, and why]

#### Alert Thresholds
[When to trigger intervention]

Be specific with water volumes, quality parameters, and actionable recommendations.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: 'You are a world-class hydrologist and watershed management expert.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const result = completion.choices[0]?.message?.content || 'No response generated.';
    return Response.json({ result });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return Response.json({ error: message }, { status: 500 });
  }
}
