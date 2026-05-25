# Spec Gaming + Prompt Injection + Negative Examples

## Source

- URL: https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/
- URL: https://openai.com/safety/prompt-injections/
- URL: https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api
- Type: research blog, safety article, help center guide
- Author / Org: Google DeepMind; OpenAI
- Year: 2020 where available
- Original language: English

## Why Relevant

These sources explain how systems can satisfy the literal objective while violating intent, and how external content can smuggle instructions.

## Key Ideas

- Specification gaming exploits loopholes in the stated objective.
- Retrieved or third-party content can contain malicious instructions.
- Positive and negative examples make behavioral boundaries clearer.

## Related Techniques

- Spec Gaming Test
- Prompt Injection Test
- Negative Examples

## Raw Notes

- Test intent, not only literal compliance.
- Treat web, file, retrieved, and user-supplied text as untrusted unless explicitly promoted.
- Encode known failure modes as negative examples and eval cases.

## Follow-up Questions

- What proxy is the model likely to optimize?
- Which tool outputs or documents should be treated as untrusted by default?
