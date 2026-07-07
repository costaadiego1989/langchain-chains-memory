import 'dotenv/config';
import { ChatOpenAI } from '@langchain/openai';
import { ChatPromptTemplate, MessagesPlaceholder } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { HumanMessage, AIMessage } from '@langchain/core/messages';

// 1. Modelo
const model = new ChatOpenAI({
  modelName: 'tencent/hy3:free',
  temperature: 0.7,
});

// Prompt com placeholder para o histórico de mensagens
const prompt = ChatPromptTemplate.fromMessages([
  ['system', 'Você é um assistente amigável. Lembre do contexto da conversa.'],
  new MessagesPlaceholder('history'),
  ['user', '{input}'],
]);

// Chain
const chain = prompt.pipe(model).pipe(new StringOutputParser());

// Histórico manual em formato de array de mensagens
const history: (HumanMessage | AIMessage)[] = [];

// Função que simula conversa com memory
async function chat(userMessage: string) {
    console.log(`\nVocê: ${userMessage}`);

  const response = await chain.invoke({
    input: userMessage,
    history,
  });

  // Adiciona ao histórico
  history.push(new HumanMessage(userMessage));
  history.push(new AIMessage(response));

  console.log(`Bot: ${response}`);
  return response;
}

await chat('Meu nome é Carlos e sou engenheiro de software');
await chat('Qual linguagem você recomenda pra mim?');
await chat('Qual meu nome mesmo?');