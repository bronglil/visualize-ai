/* lessons that also have a deep level. Address: #<lesson>/deep */
import { rag } from './rag.jsx';
import { gradientDescent } from './gradient-descent.jsx';
import { neuralNetwork } from './neural-network.jsx';
import { tokenization } from './tokenization.jsx';
import { embeddings } from './embeddings.jsx';
import { selfAttention } from './self-attention.jsx';

export const DEEP = { rag, 'gradient-descent': gradientDescent, 'neural-network': neuralNetwork, tokenization, embeddings, 'self-attention': selfAttention };
