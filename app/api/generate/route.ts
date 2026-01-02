import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

type CodePayload = {
  html: string;
    css: string;
      javascript: string;
      };

      function extractJson(text: string): string {
        const cleaned = text
            .replace(/```json/gi, '')
                .replace(/```/g, '')
                    .trim();

                      const start = cleaned.indexOf('{');
                        const end = cleaned.lastIndexOf('}');
                          if (start >= 0 && end > start) {
                              return cleaned.slice(start, end + 1);
                                }

                                  return cleaned;
                                  }

                                  export async function POST(req: Request) {
                                    try {
                                        const body = await req.json();
                                            const { prompt } = body;

                                                if (!prompt) {
                                                      return NextResponse.json(
                                                              { error: 'Prompt vazio' },
                                                                      { status: 400 }
                                                                            );
                                                                                }

                                                                                    const apiKey = process.env.GEMINI_API_KEY;

                                                                                        if (!apiKey) {
                                                                                              return NextResponse.json(
                                                                                                      { error: 'GEMINI_API_KEY não configurada' },
                                                                                                              { status: 500 }
                                                                                                                    );
                                                                                                                        }

                                                                                                                            const genAI = new GoogleGenerativeAI(apiKey);
                                                                                                                                const model = genAI.getGenerativeModel({
                                                                                                                                      model: 'gemini-1.5-flash',
                                                                                                                                          });

                                                                                                                                              const systemPrompt = `
                                                                                                                                              Gere APENAS um JSON válido no formato:

                                                                                                                                              {
                                                                                                                                                "html": "",
                                                                                                                                                  "css": "",
                                                                                                                                                    "javascript": ""
                                                                                                                                                    }

                                                                                                                                                    Sem explicações, sem texto fora do JSON.
                                                                                                                                                    O conteúdo deve ser um mini site funcional.
                                                                                                                                                    `;

                                                                                                                                                        const result = await model.generateContent(
                                                                                                                                                              systemPrompt + '\n\nPedido do usuário:\n' + prompt
                                                                                                                                                                  );

                                                                                                                                                                      const text = result.response.text();
                                                                                                                                                                          const jsonString = extractJson(text);

                                                                                                                                                                              const data = JSON.parse(jsonString) as CodePayload;

                                                                                                                                                                                  return NextResponse.json(data);
                                                                                                                                                                                    } catch (err: any) {
                                                                                                                                                                                        console.error('Erro API:', err);
                                                                                                                                                                                            return NextResponse.json(
                                                                                                                                                                                                  { error: 'Erro ao gerar código' },
                                                                                                                                                                                                        { status: 500 }
                                                                                                                                                                                                            );
                                                                                                                                                                                                              }
                                                                                                                                                                                                              }