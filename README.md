# LangChain Chains & Memory

Pipelines de LLM com LangChain: prompt templates, output parsing estruturado (Zod), e memória conversacional multi-turn.

## O que faz

- Chain básica com LCEL (`prompt.pipe(model).pipe(parser)`)
- Output parsing tipado com Zod (JSON estruturado do LLM)
- Memory conversacional (LLM lembra contexto entre turnos)

## Stack

- TypeScript
- LangChain JS (@langchain/openai, @langchain/core)
- Zod (validação de schemas)
- OpenRouter como backend

## Como rodar

```bash
npm install
cp .env.example .env  # OPENAI_API_KEY=sua-key-openrouter

npm run ex1   # Chain básica (prompt template + model + parser)
npm run ex2   # Output parsing estruturado (Zod schema)
npm run ex3   # Memory multi-turn (conversa com contexto)
```

## Conceitos demonstrados

| Exercício | Conceito | Output |
|-----------|----------|--------|
| ex1 | LCEL chains | String formatada |
| ex2 | StructuredOutputParser + Zod | JSON tipado (titulo, tags, dificuldade) |
| ex3 | MessagesPlaceholder + history | LLM lembra nome e contexto |

## Aprendizados-chave

- `.pipe()` conecta componentes em sequência (output → input)
- `{variavel}` no template = placeholder substituído no invoke
- `MessagesPlaceholder` injeta array de mensagens (history) no prompt
- Zod schema valida output do LLM — se não bater, joga erro
- LangChain lê `OPENAI_API_KEY` e `OPENAI_BASE_URL` automaticamente do env
