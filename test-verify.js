import { generateNotesFromTopic } from './src/utils/handwritingEngine.js';
import { SAMPLE_NOTES } from './src/data/sampleNotes.js';
import { INTERVIEW_PACKS } from './src/data/interviewPacks.js';

console.log('--- TEST 1: Sample Notes Library Check ---');
console.log(`Loaded ${SAMPLE_NOTES.length} rich sample notes.`);
SAMPLE_NOTES.forEach(n => {
  console.log(`- [${n.category}] ${n.title} (${n.pageData.length} pages, ${n.paperStyle} paper)`);
  if (!n.pageData || n.pageData.length === 0) throw new Error(`Empty pages in note ${n.id}`);
});

console.log('\n--- TEST 2: Procedural Generator (Custom Topic) ---');
const customNote = generateNotesFromTopic({
  topic: 'Quantum Computing Qubits & Entanglement',
  packType: 'exam',
  paperStyle: 'grid',
  inkColor: 'navy',
  font: 'architect',
  includeDiagrams: true,
  includeMarginNotes: true
});

console.log(`Generated Title: "${customNote.title}"`);
console.log(`Category: ${customNote.category} | Subject: ${customNote.subject}`);
console.log(`Pages: ${customNote.pages} | Read time: ${customNote.estimatedReadTime}`);
console.log(`Page 1 sections: ${customNote.pageData[0].sections.map(s => s.type).join(', ')}`);
console.log(`Page 1 marginalia: ${customNote.pageData[0].marginalia.length} margin notes`);

if (customNote.pageData.length !== 2) throw new Error('Expected 2 pages for exam pack');

console.log('\n--- TEST 3: Interview Packs Verification ---');
console.log(`Loaded ${INTERVIEW_PACKS.length} interview categories.`);
INTERVIEW_PACKS.forEach(p => {
  console.log(`- ${p.title}: ${p.items.length} preview questions`);
});

console.log('\n✅ All unit and data integrity tests PASSED successfully!');
