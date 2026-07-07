import 'dotenv/config';
import { ChatOpenAI } from '@langchain/openai';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { StructuredOutputParser } from '@langchain/core/output_parsers';
import { z } from 'zod';

// 1. Definir schema do output esperado
const parser = StructuredOutputParser.fromZodSchema(
  z.object({
    titulo: z.string().describe('Título do artigo'),
    resumo: z.string().describe('Resumo em 2 frases'),
    tags: z.array(z.string()).describe('3 a 5 tags relevantes'),
    dificuldade: z.enum(['iniciante', 'intermediário', 'avançado']),
  })
);

// 2. Modelo
const model = new ChatOpenAI({
  modelName: 'tencent/hy3:free',
  temperature: 0.3,
});

// 3. Prompt — inclui format_instructions gerado automaticamente pelo parser
const prompt = ChatPromptTemplate.fromMessages([
  ['system', 'Gere metadados para um artigo técnico.\n{format_instructions}'],
  ['user', 'Artigo sobre: {topic}'],
]);

// 4. Chain
const chain = prompt.pipe(model).pipe(parser);

// 5. Invocar
const result = await chain.invoke({
  topic: 'Kubernetes para iniciantes',
  format_instructions: parser.getFormatInstructions(),
});

// result é TIPADO: { titulo: string, resumo: string, tags: string[], dificuldade: ... }
console.log('Tipo:', typeof result);
console.log('Resultado:', JSON.stringify(result, null, 2));
console.log('Tags:', result!.tags);
console.log('Dificuldade:', result!.dificuldade);