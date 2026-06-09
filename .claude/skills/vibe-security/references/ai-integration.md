# AI/LLM Integration Security

## API Key Protection

AI API keys (OpenAI, Anthropic, Google, etc.) must never appear in client-side code. Exposed keys can result in substantial financial damage within minutes. Always proxy AI calls through a server-side endpoint with authentication.

## Cost Management

Implement dual-layer spending controls:
1. Provider dashboard hard caps
2. Application-level per-user limits (track token usage per user in your database)

Provider-level protections may have delays, so application-level limits are essential.

## Prompt Injection Defense

Separate system instructions from user input using structured message formatting rather than string concatenation. Even properly formatted requests require additional safeguards for critical applications:
- Input filtering for known injection patterns
- Output validation before acting on LLM responses
- Never pass user input directly as system prompt content

```typescript
// Bad: string concatenation
const prompt = `You are a helpful assistant. User says: ${userInput}`;

// Good: structured messages
const messages = [
  { role: 'system', content: 'You are a helpful assistant.' },
  { role: 'user', content: userInput }
];
```

## Output Treatment

LLM responses carry inherent risks and should be handled like untrusted external data:
- Sanitize HTML content before rendering
- Avoid executing LLM-generated code without isolation/sandboxing
- Validate all parameters before processing

## Tool Access Control

When LLMs interact with external systems:
- Restrict permissions through allowlists
- Validate parameters against schemas
- Employ minimal access levels (principle of least privilege)
- Maintain audit logs of all tool calls
- Prevent dynamic command construction from user data
