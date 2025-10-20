const appRoot = document.getElementById('app');
const appShell = document.querySelector('.app-shell');
const authModal = document.querySelector('.auth-modal');
const authForm = document.querySelector('.auth-form');
const closeModalBtn = document.querySelector('.close-modal');
const chatLog = document.querySelector('.chat-log');
const chatForm = document.querySelector('.chat-input');
const promptForm = document.querySelector('.prompt-form');
const actionButtons = document.querySelectorAll('[data-action]');

let currentCreator = null;

const accentPhrases = {
  story: [
    'Stack micro-cliffhangers every 45 seconds.',
    'Blend curiosity loops with narrative payoffs.',
    'Intercut the timeline with mini flash-forwards to tease the payoff.'
  ],
  data: [
    'Drop proof-of-performance data after each key claim.',
    'Overlay revenue dashboards and case study stats.',
    'Anchor every section with before/after metrics.'
  ],
  emotional: [
    'Heighten stakes with visceral language and tactile descriptors.',
    'Loop back to the creator\'s internal battle every minute.',
    'Create an emotional open loop that only resolves in the final call-to-action.'
  ]
};

function openModal() {
  authModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  authModal.setAttribute('aria-hidden', 'true');
}

function activateDashboard(profile) {
  currentCreator = profile;
  localStorage.setItem('faceless-playbook:creator', JSON.stringify(profile));
  appRoot.style.display = 'none';
  appShell.hidden = false;
  document.body.style.overflow = 'hidden';
  appendSystemMessage(`Welcome back, ${profile.channel}! Ready to build a retention monster?`);
}

function resetToLanding() {
  currentCreator = null;
  localStorage.removeItem('faceless-playbook:creator');
  appShell.hidden = true;
  appRoot.style.display = '';
  document.body.style.overflow = '';
  chatLog.innerHTML = '';
}

function appendBubble(role, content) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${role}`;
  bubble.innerHTML = content;
  chatLog.appendChild(bubble);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function appendSystemMessage(message) {
  appendBubble('ai', `<p>${message}</p>`);
}

function generateScript({ topic, length, avatar, cta, retention }) {
  const minutes = Number(length) || 12;
  const beats = Math.max(6, Math.round(minutes / 2));
  const retentionNotes = accentPhrases[retention] || accentPhrases.story;
  const hook = `Hook: Imagine ${avatar ? `${avatar.toLowerCase()} ` : ''}unlocking ${topic.toLowerCase()} without ever showing your face.`;
  const coldOpen = `Cold Open: Start with a cinematic POV shot of dashboards spiking, overlay "${topic}" in bold kinetic typography, then snap to you saying "This is how we engineered ${minutes} minutes of pure watch-time gravity."`;
  const chapters = Array.from({ length: beats }).map((_, index) => {
    const chapterNumber = index + 1;
    const pivot = retentionNotes[index % retentionNotes.length];
    return `<li><strong>Chapter ${chapterNumber}:</strong> ${createChapter(topic, chapterNumber)} <em>${pivot}</em></li>`;
  }).join('');

  const patternInterrupts = [
    'Drop a 3-second B-roll montage of viral clips with overlays of CPM spikes.',
    'Cut to a candid, raw microphone moment that feels off-script.',
    'Switch to a bold typographic screen listing the myth you are about to break.',
    'Inject a countdown timer whenever a new monetization lever is revealed.'
  ];

  return `
    <h3>${topic} — ${minutes} Minute Script Architecture</h3>
    <p><strong>${hook}</strong></p>
    <p>${coldOpen}</p>
    <h4>Chapter Flow</h4>
    <ol>${chapters}</ol>
    <h4>High-Retention Pattern Interrupts</h4>
    <ul>${patternInterrupts.map((item) => `<li>${item}</li>`).join('')}</ul>
    <h4>CTA & Monetization Path</h4>
    <p>Deliver a proof stack, then pivot to: <strong>${cta || 'Join the Faceless PlayBook membership for the full automation blueprint.'}</strong></p>
    <p>Close with a Skool overlay linking directly to the community with a 24-hour bonus to trigger urgency.</p>
    <h4>Scene Direction</h4>
    <ul>
      <li>Alternate between faceless B-roll, kinetic typography, and over-the-shoulder Notion shots.</li>
      <li>Embed subtle sound design hits at every narrative cliffhanger.</li>
      <li>Use punch-in zooms on value bombs to amplify dopamine hits.</li>
    </ul>
  `;
}

function createChapter(topic, index) {
  const angles = [
    `Show the hidden mechanics driving ${topic.toLowerCase()}.`,
    'Break down a real automation SOP step-by-step.',
    'Reveal the retention fail that almost tanked a viral upload and how you fixed it.',
    'Stack social proof with revenue screenshots and fan testimonials.',
    'Deliver a mini masterclass on monetizing the watch-time surge.',
    'Set up the cliffhanger that tees up your CTA with urgency.'
  ];
  return angles[(index - 1) % angles.length];
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const formData = new FormData(authForm);
  const email = formData.get('email');
  const channel = formData.get('channel');
  if (!email || !channel) {
    return;
  }
  const profile = {
    email,
    channel,
    joined: new Date().toISOString()
  };
  closeModal();
  activateDashboard(profile);
}

function handlePromptSubmit(event) {
  event.preventDefault();
  const formData = new FormData(promptForm);
  const payload = {
    topic: formData.get('topic')?.trim() || 'High retention automation',
    length: formData.get('length'),
    avatar: formData.get('avatar')?.trim() || 'Ambitious creators',
    cta: formData.get('cta')?.trim(),
    retention: formData.get('retention') || 'story'
  };
  appendBubble('user', `<p>Generate a ${payload.length || '12'} minute video about <strong>${payload.topic}</strong>.</p>`);
  setTimeout(() => {
    appendBubble('ai', generateScript(payload));
  }, 350);
}

function generateAiReply(message) {
  const prompts = [
    'Anchor every script in a tension arc and promise a payoff the viewer cannot skip.',
    'Publish at velocity—YouTube rewards consistent uploads more than flawless ones.',
    'Automate your edits, but never automate your insights. That\'s what makes you irreplaceable.',
    'Batch record voiceovers in 45-minute sprints, then let the team handle the assembly line.'
  ];
  const base = prompts[message.length % prompts.length];
  return `${base} Also, keep your CTA pointed at the Skool community—community is the conversion engine.`;
}

function handleChatSubmit(event) {
  event.preventDefault();
  const input = chatForm.elements.namedItem('message');
  const message = input.value.trim();
  if (!message) return;
  appendBubble('user', `<p>${message}</p>`);
  input.value = '';
  setTimeout(() => {
    appendBubble('ai', `<p>${generateAiReply(message)}</p>`);
  }, 300);
}

function restoreSession() {
  const stored = localStorage.getItem('faceless-playbook:creator');
  if (!stored) return;
  try {
    const profile = JSON.parse(stored);
    if (profile?.channel) {
      activateDashboard(profile);
    }
  } catch (error) {
    console.error('Failed to restore session', error);
    localStorage.removeItem('faceless-playbook:creator');
  }
}

actionButtons.forEach((button) => {
  const action = button.dataset.action;
  if (action === 'preview') {
    button.addEventListener('click', () => {
      appendBubble('ai', '<p>Sign in to experience the command center.</p>');
      openModal();
    });
    return;
  }

  if (action === 'logout') {
    button.addEventListener('click', () => {
      resetToLanding();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    return;
  }

  button.addEventListener('click', openModal);
});

closeModalBtn.addEventListener('click', closeModal);
authModal.addEventListener('click', (event) => {
  if (event.target === authModal) {
    closeModal();
  }
});

authForm.addEventListener('submit', handleAuthSubmit);
promptForm.addEventListener('submit', handlePromptSubmit);
chatForm.addEventListener('submit', handleChatSubmit);

restoreSession();
