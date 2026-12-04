import { mkdirSync, writeFileSync } from 'node:fs';

const LINE = "Next week Bitcoin claws back above $50,000 while the AI agent that panic-sold it at $47,000 quietly buys it back and charges its owner a 2% 'emotional support' fee.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');
