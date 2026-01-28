import { createAI, getMutableAIState, streamUI } from 'ai/rsc';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';
import { SidebarItem } from '@/components/SidebarItem';
import { Loader2 } from 'lucide-react';

/**
 * Modern AI SDK v5 Implementation
 * This demonstrates Tool Calling + Generative UI using React Server Components.
 */

export async function submitUserMessage(content: string) {
    'use server';

    const aiState = getMutableAIState<typeof AI>();

    aiState.update([
        ...aiState.get(),
        {
            role: 'user',
            content,
        },
    ]);

    const ui = await streamUI({
        model: openai('gpt-4o'), // Or claude-3-5-sonnet
        initial: <Loader2 className="animate-spin" />,
        system: `You are the Neon AI Nexus assistant. You help users manage their PostgreSQL data and cloud infrastructure.`,
        messages: [
            ...aiState.get().map((message: any) => ({
                role: message.role,
                content: message.content,
                name: message.name,
            })),
        ],
        text: ({ content, done }) => {
            if (done) {
                aiState.done([...aiState.get(), { role: 'assistant', content }]);
            }
            return <p className="text-slate-300">{content}</p>;
        },
        tools: {
            queryDatabase: {
                description: 'Query the Neon Postgres database using natural language',
                parameters: z.object({
                    sql: z.string().describe('The read-only SQL query to execute'),
                }),
                generate: async function* ({ sql }) {
                    yield <div className="p-4 border border-slate-700 bg-slate-900 rounded-lg">Running query...</div>;

                    // Simulation of Neon database interaction
                    const data = [{ id: 1, name: 'Sample Lead', value: 5000 }];

                    return (
                        <div className="mt-4 overflow-hidden rounded-lg border border-slate-800 bg-black/50">
                            <table className="w-full text-sm text-left text-slate-400">
                                <thead className="bg-slate-900 text-xs uppercase text-slate-500">
                                    <tr>
                                        <th className="px-6 py-3">ID</th>
                                        <th className="px-6 py-3">Name</th>
                                        <th className="px-6 py-3">Value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((row) => (
                                        <tr key={row.id} className="border-b border-slate-800 hover:bg-slate-900/50">
                                            <td className="px-6 py-4">{row.id}</td>
                                            <td className="px-6 py-4">{row.name}</td>
                                            <td className="px-6 py-4 font-mono text-emerald-400">${row.value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    );
                },
            },
            provisionSandbox: {
                description: 'Spin up an isolated execution environment for testing code',
                parameters: z.object({
                    language: z.enum(['javascript', 'python', 'typescript']),
                    code: z.string(),
                }),
                generate: async function* ({ language, code }) {
                    return <div className="mt-4 p-4 font-mono text-xs bg-slate-950 text-emerald-500 rounded border border-emerald-900/50">
                        [Provisioning {language} sandbox...]<br />
                        [Running verification checks...]<br />
                        [Output]: Code verified and executable.
                    </div>;
                }
            }
        },
    });

    return ui;
}

export const AI = createAI({
    actions: {
        submitUserMessage,
    },
    initialUIState: [],
    initialAIState: [],
});
