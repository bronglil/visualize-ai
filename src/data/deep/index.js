/* lessons that also have a deep level. Address: #<lesson>/deep */
import { rag } from './rag.jsx';
import { gradientDescent } from './gradient-descent.jsx';
import { neuralNetwork } from './neural-network.jsx';
import { tokenization } from './tokenization.jsx';
import { embeddings } from './embeddings.jsx';
import { selfAttention } from './self-attention.jsx';
import { transformer } from './transformer-overview.jsx';
import { llmTraining } from './how-llms-are-trained.jsx';
import { prompting } from './prompt-anatomy.jsx';
import { agentsDeep } from './agents.jsx';
import { toolCalling } from './tool-calling.jsx';
import { chunkingDeep } from './chunking.jsx';
import { mcpDeep } from './mcp.jsx';
import { fineTuningDeep } from './fine-tuning.jsx';
import { testingDeep } from './testing-ai.jsx';

export const DEEP = { rag, 'gradient-descent': gradientDescent, 'neural-network': neuralNetwork, tokenization, embeddings, 'self-attention': selfAttention, 'transformer-overview': transformer, 'how-llms-are-trained': llmTraining, 'prompt-anatomy': prompting, agents: agentsDeep, 'tool-calling': toolCalling, chunking: chunkingDeep, mcp: mcpDeep, 'fine-tuning': fineTuningDeep, 'testing-ai': testingDeep };
