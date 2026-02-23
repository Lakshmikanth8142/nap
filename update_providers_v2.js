import fs from 'fs';

const path = 'src/config/providers.ts';
let content = fs.readFileSync(path, 'utf8');
let lines = content.split(/\r?\n/);

// Function to replace a block given a start marker and end marker logic
function replaceBlock(providerId, newContentLines) {
    const startIndex = lines.findIndex(line => line.includes(`id: '${providerId}'`));
    if (startIndex === -1) {
        console.log(`${providerId} not found`);
        return;
    }

    // The start index is actually one line BEFORE the id, because the block starts with {
    let blockStart = startIndex - 1; // The { line

    // find the matching closing brace for this block. 
    let blockEnd = -1;
    for (let i = startIndex; i < lines.length; i++) {
        // We look for "    }," which closes the provider object
        if (lines[i].trim() === '},') {
            blockEnd = i;
            break;
        }
    }

    if (blockEnd !== -1) {
        lines.splice(blockStart, blockEnd - blockStart + 1, ...newContentLines);
        console.log(`Replaced ${providerId} block`);
    } else {
        console.log(`Could not find end of ${providerId} block`);
    }
}

const xaiNewBlock = `    {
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
    },`.split('\n');

const githubNewBlock = `    {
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
    },`.split('\n');

// Replace GitHub first (lower in file)
replaceBlock('github', githubNewBlock);
replaceBlock('xai', xaiNewBlock);

fs.writeFileSync(path, lines.join('\n'), 'utf8');
