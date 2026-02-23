import fs from 'fs';

const path = 'src/config/providers.ts';
let content = fs.readFileSync(path, 'utf8');

// Replace xAI config
const xaiOld = `    // ─── 4. xAI / Grok ────────────────────────────────────────────────
    {
        id: 'xai',
        name: 'xAI (Grok)',
        description: 'Grok-3, Grok-2 and more',
        apiBase: 'https://api.x.ai/v1',
        docsUrl: 'https://docs.x.ai',
        keyPlaceholder: 'xai-...',
        apiFormat: 'openai',
        models: [
            { id: 'grok-3', name: 'Grok 3' },
            { id: 'grok-3-fast', name: 'Grok 3 Fast' },
            { id: 'grok-3-mini', name: 'Grok 3 Mini' },
            { id: 'grok-3-mini-fast', name: 'Grok 3 Mini Fast' },
            { id: 'grok-2-1212', name: 'Grok 2' },
            { id: 'grok-2-vision-1212', name: 'Grok 2 Vision' },
            { id: 'grok-vision-beta', name: 'Grok Vision Beta' },
            { id: 'grok-beta', name: 'Grok Beta' },
        ],
    },`;

const xaiNew = `    // ─── 4. xAI / Grok ────────────────────────────────────────────────
    {
        id: 'xai',
        name: 'xAI (Grok)',
        description: 'Grok-3, Grok-2 and more',
        apiBase: 'https://openrouter.ai/api/v1',
        docsUrl: 'https://openrouter.ai/docs',
        keyPlaceholder: 'sk-or-... (OpenRouter Key)',
        apiFormat: 'openai',
        models: [
            { id: 'x-ai/grok-3', name: 'Grok 3 (via OpenRouter)' },
            { id: 'x-ai/grok-3-mini', name: 'Grok 3 Mini (via OpenRouter)' },
            { id: 'x-ai/grok-2-1212', name: 'Grok 2 (via OpenRouter)' },
            { id: 'x-ai/grok-2-vision-1212', name: 'Grok 2 Vision (via OpenRouter)' },
            { id: 'x-ai/grok-vision-beta', name: 'Grok Vision Beta (via OpenRouter)' },
            { id: 'x-ai/grok-beta', name: 'Grok Beta (via OpenRouter)' },
        ],
    },`;

// Replace GitHub config
const githubOld = `    // ─── 5. GitHub Models ──────────────────────────────────────────────
    {
        id: 'github',
        name: 'GitHub Models',
        description: 'Azure-hosted open models',
        apiBase: 'https://models.inference.ai.azure.com',
        docsUrl: 'https://docs.github.com/en/github-models',
        keyPlaceholder: 'ghp_...',
        apiFormat: 'openai',
        models: [
            { id: 'gpt-4o', name: 'GPT-4o' },
            { id: 'gpt-4o-mini', name: 'GPT-4o Mini' },
            { id: 'o1', name: 'o1' },
            { id: 'o1-mini', name: 'o1 Mini' },
            { id: 'o3-mini', name: 'o3 Mini' },
            { id: 'Phi-4', name: 'Phi-4' },
            { id: 'Phi-4-mini', name: 'Phi-4 Mini' },
            { id: 'Phi-3.5-mini-instruct', name: 'Phi-3.5 Mini' },
            { id: 'Phi-3-medium-128k-instruct', name: 'Phi-3 Medium 128K' },
            { id: 'Meta-Llama-3.1-405B-Instruct', name: 'Llama 3.1 405B' },
            { id: 'Meta-Llama-3.1-70B-Instruct', name: 'Llama 3.1 70B' },
            { id: 'Meta-Llama-3.1-8B-Instruct', name: 'Llama 3.1 8B' },
            { id: 'Llama-3.3-70B-Instruct', name: 'Llama 3.3 70B' },
            { id: 'Mistral-large-2411', name: 'Mistral Large' },
            { id: 'Mistral-small', name: 'Mistral Small' },
            { id: 'Mistral-Nemo', name: 'Mistral Nemo' },
            { id: 'DeepSeek-R1', name: 'DeepSeek R1' },
            { id: 'DeepSeek-V3', name: 'DeepSeek V3' },
            { id: 'Codestral-2501', name: 'Codestral' },
            { id: 'jais-30b-chat', name: 'JAIS 30B Chat' },
            { id: 'AI21-Jamba-1.5-Large', name: 'AI21 Jamba 1.5 Large' },
            { id: 'AI21-Jamba-1.5-Mini', name: 'AI21 Jamba 1.5 Mini' },
            { id: 'Cohere-command-r-plus-08-2024', name: 'Cohere Command R+' },
            { id: 'Cohere-command-r-08-2024', name: 'Cohere Command R' },
        ],
    },`;

const githubNew = `    // ─── 5. GitHub Models ──────────────────────────────────────────────
    {
        id: 'github',
        name: 'GitHub Models',
        description: 'Azure-hosted models via OpenRouter',
        apiBase: 'https://openrouter.ai/api/v1',
        docsUrl: 'https://openrouter.ai/docs',
        keyPlaceholder: 'sk-or-... (OpenRouter Key)',
        apiFormat: 'openai',
        models: [
            { id: 'openai/gpt-4o', name: 'GPT-4o (via OpenRouter)' },
            { id: 'openai/gpt-4o-mini', name: 'GPT-4o Mini (via OpenRouter)' },
            { id: 'openai/o1', name: 'o1 (via OpenRouter)' },
            { id: 'openai/o1-mini', name: 'o1 Mini (via OpenRouter)' },
            { id: 'openai/o3-mini', name: 'o3 Mini (via OpenRouter)' },
            { id: 'microsoft/phi-4', name: 'Phi-4 (via OpenRouter)' },
            { id: 'microsoft/phi-3-medium-128k-instruct', name: 'Phi-3 Medium (via OpenRouter)' },
            { id: 'meta-llama/llama-3.1-405b-instruct', name: 'Llama 3.1 405B (via OpenRouter)' },
            { id: 'meta-llama/llama-3.1-70b-instruct', name: 'Llama 3.1 70B (via OpenRouter)' },
            { id: 'meta-llama/llama-3.1-8b-instruct', name: 'Llama 3.1 8B (via OpenRouter)' },
            { id: 'meta-llama/llama-3.3-70b-instruct', name: 'Llama 3.3 70B (via OpenRouter)' },
            { id: 'mistralai/mistral-large-2411', name: 'Mistral Large (via OpenRouter)' },
            { id: 'mistralai/mistral-small-24b-instruct-2501', name: 'Mistral Small (via OpenRouter)' },
            { id: 'mistralai/mistral-nemo', name: 'Mistral Nemo (via OpenRouter)' },
            { id: 'deepseek/deepseek-r1', name: 'DeepSeek R1 (via OpenRouter)' },
            { id: 'deepseek/deepseek-chat', name: 'DeepSeek V3 (via OpenRouter)' },
            { id: 'mistralai/codestral-2501', name: 'Codestral (via OpenRouter)' },
            { id: 'ai21/jamba-1-5-large', name: 'AI21 Jamba 1.5 Large (via OpenRouter)' },
            { id: 'ai21/jamba-1-5-mini', name: 'AI21 Jamba 1.5 Mini (via OpenRouter)' },
            { id: 'cohere/command-r-plus-08-2024', name: 'Cohere Command R+ (via OpenRouter)' },
            { id: 'cohere/command-r-08-2024', name: 'Cohere Command R (via OpenRouter)' },
        ],
    },`;

if (content.includes(xaiOld)) {
    content = content.replace(xaiOld, xaiNew);
    console.log('Replaced xAI config');
} else {
    console.log('xAI config not found');
}

if (content.includes(githubOld)) {
    content = content.replace(githubOld, githubNew);
    console.log('Replaced GitHub config');
} else {
    console.log('GitHub config not found');
}

fs.writeFileSync(path, content, 'utf8');
