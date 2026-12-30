'use strict';

const projectDetails = {
  agents: {
    category: 'GENERATIVE AI / MULTI-AGENT SYSTEMS',
    title: 'AI Multi-Agent Product Integration Hub',
    description: 'An online store where customers shop by chatting with AI agents, in English and Egyptian Arabic. The AI is treated as an untrusted client: it can suggest an order, but only the customer can place one. Built in a team of two and tested with sample data; not live with real customers yet.',
    metrics: [['105 / 105', 'Evaluation steps passed in the latest live-model run'], ['23 / 23', 'Test searches right, versus about half with embeddings alone']],
    features: [
      'Finds products by need, not only by name: “something to ease my neck” finds the laptop stand.',
      'Builds, changes and tracks orders in a chat, or with buttons on the page.',
      'Hands questions it can’t answer to the store team, and shows the reply to the customer.',
      'Supports customer accounts, delivery tracking, refunds and Stripe checkout, with a simulated payment page for testing.',
      'Gives the store owner an assistant that reports sales and drafts replies and changes. Nothing happens without approval.',
      'Shows every AI conversation with the agent’s choice, response time and cost.',
      'Connects to a customer’s own AI app through MCP. It can prepare an order, never place it.'
    ],
    highlights: [
      'Redesigned the four LangGraph agents after they claimed changes they hadn’t made. The model now only chooses an action, and code performs it and writes the confirmation.',
      'Kept order and payment permissions out of every agent’s reach, so a prompt injection can’t place an order.',
      'Added an LLM selection step to semantic search, so it can also answer that nothing fits.',
      'Wrote an evaluation suite that replays customer conversations with the live model and checks the outcome, not the wording.',
      'Built the MCP server, the owner’s assistant, the AI activity view and the right-to-left Arabic store page.'
    ],
    stack: ['Python', 'LangGraph', 'FastAPI', 'TypeScript', 'PostgreSQL', 'Redis', 'MCP', 'Docker'],
    repo: null // add the link when the repository is public
  },
  itqan: {
    category: 'FULL-STACK / LEARNING PLATFORM',
    title: 'ITQAN Learning Platform',
    description: 'My own full-stack learning platform, designed for one-to-one and group classes over Microsoft Teams. It is still in development.',
    highlights: [
      'Building separate student, tutor and admin portals.',
      'Designed for one-to-one and group classes over Microsoft Teams.',
      'Developed in Cursor with AI-assisted coding.'
    ],
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    repo: null
  },
  enquiry: {
    category: 'GENERATIVE AI / WORKFLOW AUTOMATION',
    title: 'AI Enquiry-Management Workflow',
    description: 'A demo workflow that receives customer enquiries, classifies them and drafts a suggested reply for a person to review.',
    highlights: [
      'Built the workflow in n8n with GPT-4o and webhooks.',
      'Added input validation and checks on the model’s output.',
      'Added human review before any reply is sent.'
    ],
    stack: ['n8n', 'GPT-4o', 'Webhooks'],
    repo: null
  },
  university: {
    category: 'GENERATIVE AI / RETRIEVAL-AUGMENTED GENERATION',
    title: 'University AI Assistant Agent',
    description: 'A retrieval-augmented generation assistant that brings relevant university information into the answer generation process through document embeddings and semantic search.',
    highlights: [
      'Developed a RAG pipeline using embeddings and semantic search.',
      'Applied document chunking strategies to support retrieval of relevant context.',
      'Implemented role-based access control (RBAC).',
      'Integrated live querying to improve contextual accuracy of AI responses.'
    ],
    stack: ['Python', 'LangChain', 'ChromaDB', 'Flask', 'RAG', 'RBAC'],
    repo: null
  },
  asl: {
    category: 'COMPUTER VISION / REAL-TIME GESTURE RECOGNITION',
    title: 'Real-Time ASL GPT',
    description: 'A SqueezeFormer-based model and low-latency inference pipeline for real-time gesture recognition, developed with large-scale data processing and tracked experimentation.',
    metrics: [['200GB+', 'Dataset processed'], ['89%', 'Validation similarity']],
    highlights: [
      'Processed a dataset of more than 200GB for model development.',
      'Trained a SqueezeFormer-based model achieving 89% validation similarity.',
      'Developed a low-latency inference pipeline for real-time gesture recognition.',
      'Tracked experiments and model performance with Neptune.'
    ],
    stack: ['Python', 'PyTorch', 'MediaPipe', 'SqueezeFormer', 'Neptune'],
    repo: null
  },
  medical: {
    category: 'COMPUTER VISION / APPLIED DEEP LEARNING',
    title: 'Medical X-ray Image Classification',
    description: 'A convolutional neural network project for pneumonia image classification using Python and TensorFlow.',
    highlights: [
      'Built a CNN-based classifier for pneumonia detection in X-ray images.',
      'Used data augmentation during model development.',
      'Applied hyperparameter tuning to refine the model.'
    ],
    stack: ['Python', 'TensorFlow', 'CNN', 'Data augmentation', 'Hyperparameter tuning'],
    repo: null
  }
};

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('site-nav');

function closeMenu() {
  navigation.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}

menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuToggle.focus();
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 680) closeMenu();
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    let count = 0;
    document.querySelectorAll('.project-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
      if (!card.hidden) count += 1;
    });
    const label = filter === 'all' ? 'all projects' : filter === 'generative' ? 'Generative AI projects' : filter === 'fullstack' ? 'Full-stack projects' : 'Computer vision projects';
    document.getElementById('filter-status').textContent = `Showing ${count} ${label}.`;
  });
});

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const dialog = document.getElementById('project-dialog');
const dialogContent = document.getElementById('dialog-content');
let lastProjectTrigger = null;
let previousBodyOverflow = '';

document.querySelectorAll('.project-open').forEach(button => {
  button.addEventListener('click', () => {
    const project = projectDetails[button.dataset.project];
    if (!project) return;
    lastProjectTrigger = button;
    dialogContent.replaceChildren();
    dialogContent.append(element('p', 'eyebrow', project.category));
    const title = element('h2', '', project.title);
    title.id = 'dialog-title';
    dialogContent.append(title, element('p', 'dialog-description', project.description));
    if (project.metrics) {
      const metrics = element('div', 'dialog-metrics');
      project.metrics.forEach(([value, label]) => {
        const metric = element('div', 'dialog-metric');
        metric.append(element('strong', '', value), element('span', '', label));
        metrics.append(metric);
      });
      dialogContent.append(metrics);
    }
    if (project.features) {
      const features = element('ul', 'dialog-list');
      project.features.forEach(feature => features.append(element('li', '', feature)));
      dialogContent.append(element('h3', 'dialog-subtitle', 'What it does'), features);
    }
    dialogContent.append(element('h3', 'dialog-subtitle', 'What I built'));
    const list = element('ul', 'dialog-list');
    project.highlights.forEach(highlight => list.append(element('li', '', highlight)));
    dialogContent.append(list, element('h3', 'dialog-subtitle', 'Technical stack'));
    const stack = element('div', 'tags dialog-stack');
    project.stack.forEach(technology => stack.append(element('span', '', technology)));
    dialogContent.append(stack);
    const actions = element('div', 'dialog-actions');
    const discuss = element('a', 'button primary', 'Discuss this project ↗');
    discuss.href = `mailto:ahmed.abdelrazek.dev@gmail.com?subject=${encodeURIComponent('Let’s talk about ' + project.title)}`;
    const github = element('a', 'text-link', project.repo ? 'View source code ↗' : 'Visit my GitHub ↗');
    github.href = project.repo || 'https://github.com/Ahmedabdelrazek1';
    github.target = '_blank';
    github.rel = 'noopener noreferrer';
    actions.append(discuss, github);
    dialogContent.append(actions);
    if (typeof dialog.showModal === 'function') {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      dialog.scrollTop = 0;
      document.getElementById('dialog-close').focus();
    } else {
      dialog.setAttribute('open', '');
      dialog.scrollIntoView({block: 'center'});
    }
  });
});

function closeProject() {
  if (typeof dialog.close === 'function') dialog.close();
  else {
    dialog.removeAttribute('open');
    restoreAfterDialog();
  }
}
function restoreAfterDialog() {
  document.body.style.overflow = previousBodyOverflow;
  if (lastProjectTrigger) lastProjectTrigger.focus({preventScroll: true});
}
document.getElementById('dialog-close').addEventListener('click', closeProject);
dialog.addEventListener('close', restoreAfterDialog);
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
});

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 3500);
}

document.getElementById('copy-email').addEventListener('click', async () => {
  const email = 'ahmed.abdelrazek.dev@gmail.com';
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(email);
    showToast('Email address copied.');
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('contact-email'));
    selection.removeAllRanges();
    selection.addRange(range);
    showToast('Email selected. Press Ctrl+C or ⌘C to copy.');
  }
});

document.getElementById('year').textContent = String(new Date().getFullYear());

if ('IntersectionObserver' in window) {
  const sections = document.querySelectorAll('main section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach(link => {
        if (link.getAttribute('href') === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, {rootMargin: '-15% 0px -60% 0px', threshold: 0});
  sections.forEach(section => observer.observe(section));
}
