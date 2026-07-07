import 'dotenv/config';
import { ChatOpenAI } from '@langchain/openai';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';

// 1. Modelo — LangChain lê OPENAI_API_KEY e OPENAI_BASE_URL do env automaticamente
const model = new ChatOpenAI({
  modelName: 'tencent/hy3:free',
  temperature: 0.7,
});

// 2. Prompt template — define estrutura com variáveis
const prompt = ChatPromptTemplate.fromMessages([
  ['system', 'Você é um professor de programação. Explique de forma simples e direta.'],
  ['user', 'Explique {topic} em {sentences} frases.'],
]);

// 3. Parser — extrai só o texto (sem metadata)
const parser = new StringOutputParser();

// 4. Chain — conecta tudo com pipe
const chain = prompt.pipe(model).pipe(parser);

// 5. Invocar — passa as variáveis do template
const result = await chain.invoke({
  topic: 'Docker',
  sentences: '3',
});

console.log(result);