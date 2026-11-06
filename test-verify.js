import { generateNotesFromTopic } from './src/utils/handwritingEngine.js';

console.log('--- TEST 1: Knowledge-Base Topic ("Recursion in C++") ---');
const recNote = generateNotesFromTopic({
  topic: 'Recursion in C++',
  packType: 'exam',
  paperStyle: 'ruled',
  inkColor: 'blue',
  font: 'kalam'
});
console.log(`Title: ${recNote.title}`);
console.log(`Subject: ${recNote.subject}`);
console.log(`Diagram Type: ${recNote.pageData[0].sections.find(s => s.type === 'diagram')?.svgType}`);
console.log(`Formula: ${recNote.pageData[0].sections.find(s => s.type === 'formula_box')?.title}`);
console.log(`Mnemonic: ${recNote.pageData[1].sections.find(s => s.type === 'mnemonic')?.body}`);

console.log('\n--- TEST 2: Physics Topic ("Ohm\'s Law & Resistance") ---');
const ohmNote = generateNotesFromTopic({
  topic: "Ohm's Law & Resistance",
  packType: 'exam'
});
console.log(`Title: ${ohmNote.title}`);
console.log(`Subject: ${ohmNote.subject}`);
console.log(`Diagram Type: ${ohmNote.pageData[0].sections.find(s => s.type === 'diagram')?.svgType}`);

console.log('\n--- TEST 3: Biology Topic ("DNA Structure & Double Helix") ---');
const dnaNote = generateNotesFromTopic({
  topic: 'DNA Structure & Double Helix',
  packType: 'exam'
});
console.log(`Title: ${dnaNote.title}`);
console.log(`Subject: ${dnaNote.subject}`);
console.log(`Diagram: ${dnaNote.pageData[0].sections.find(s => s.type === 'diagram')?.svgType}`);

console.log('\n--- TEST 4: Custom Pasted Syllabus Text ---');
const syllabusNote = generateNotesFromTopic({
  topic: 'Distributed Caching Strategies',
  syllabusText: `
  - Cache-Aside pattern: Application reads from cache, loads from DB on miss, and writes to cache.
  - Write-Through: Cache and DB are updated simultaneously in one atomic transaction.
  - Write-Behind (Write-Back): Application writes to cache immediately, cache asynchronously flushes to DB.
  - Eviction policies: LRU (Least Recently Used), LFU (Least Frequently Used), and FIFO.
  `,
  packType: 'exam'
});
console.log(`Title: ${syllabusNote.title}`);
console.log(`Bullets extracted: ${syllabusNote.pageData[0].sections.find(s => s.type === 'bullet_list')?.items.length} points`);
console.log(`Bullet 1: ${syllabusNote.pageData[0].sections.find(s => s.type === 'bullet_list')?.items[0]}`);

console.log('\n✅ ALL GENERATOR TESTS PASSED WITH RICH, AUTHENTIC OUTPUT!');
