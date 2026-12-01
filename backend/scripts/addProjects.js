/**
 * Adds (or updates, matched by title) new projects WITHOUT touching existing ones.
 * Run it using: node scripts/addProjects.js
 * Images are served from the frontend's public/project-images folder.
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Project = require('../models/Project');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const projects = [
  {
    title: 'AI Video Generator',
    description: 'A free, fully automated pipeline that turns real stories (history, epics, court cases, business frauds) into faceless, animated 9:16 shorts. A Wikipedia-grounded LLM writes the script and an adversarial judge fact-checks it, Edge TTS narrates with word-level captions, an LLM "director" maps each line to a reusable scene kit, and Remotion renders the final video locally with a generated ambient sound bed.',
    technologies: ['Python', 'Remotion', 'React', 'LLMs', 'Edge TTS', 'FFmpeg', 'Prompt Engineering'],
    imageUrl: '/project-images/ai-video-generator.jpg',
    featured: true
  },
  {
    title: 'Adversarial Robustness of the Audio Spectrogram Transformer',
    description: 'Research on sparse time-frequency attacks against the Audio Spectrogram Transformer (AST): comparing random, energy and gradient selection of the spectrogram regions to perturb, plus a pre-registered study of how patch overlap (stride) changes a localized attack. Fine-tuned AST models on ESC-50 across strides and seeds, with GPU jobs on Modal and a full dated research log.',
    technologies: ['Python', 'PyTorch', 'Transformers', 'Adversarial ML', 'Audio ML', 'ESC-50', 'Modal'],
    imageUrl: '/project-images/ast-perturbation-research.jpg',
    githubUrl: 'https://github.com/Adithya-Holla/ast-patch-attacks',
    featured: true
  }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    for (const p of projects) {
      const res = await Project.updateOne({ title: p.title }, { $set: p }, { upsert: true });
      console.log(`${p.title}: ${res.upsertedCount ? 'added' : 'updated'}`);
    }
  })
  .catch(err => { console.error('Error:', err); process.exitCode = 1; })
  .finally(() => mongoose.connection.close());
