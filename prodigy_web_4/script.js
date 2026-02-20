// Intersection observer for reveals + skill bars
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .skill-block').forEach(el => observer.observe(el));

  // Hero card bar animation
  const heroCard = document.getElementById('heroCard');
  const cardObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      heroCard.classList.add('visible');
      heroCard.querySelectorAll('.bar-fill').forEach(b => {
        b.style.width = b.style.getPropertyValue('--w') || getComputedStyle(b).getPropertyValue('--w');
        const pct = b.style.cssText.match(/--w:\s*(\S+)/)?.[1];
        if (pct) b.style.width = pct;
      });
    }
  }, { threshold: 0.3 });
  cardObserver.observe(heroCard);

  // Fix: trigger bar fills when skill blocks become visible
  document.querySelectorAll('.skill-block').forEach(block => {
    const sObs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        block.classList.add('visible');
        const fill = block.querySelector('.sb-fill');
        if (fill) {
          const w = block.style.getPropertyValue('--w') || getComputedStyle(block).getPropertyValue('--w');
          fill.style.width = w;
        }
        sObs.unobserve(block);
      }
    }, { threshold: 0.2 });
    sObs.observe(block);
  });

  function doSendMessage() {
    var name    = document.getElementById('cf_name');
    var email   = document.getElementById('cf_email');
    var message = document.getElementById('cf_message');
    var errBox  = document.getElementById('cf_error');
    var btn     = document.getElementById('cfSubmit');

    // Reset borders
    [name, email, message].forEach(function(el){ el.style.borderColor = ''; });
    errBox.style.display = 'none';

    // Validate
    var errors = [];
    if (!name.value.trim())    { name.style.borderColor = '#f53869';    errors.push('Name is required.'); }
    if (!email.value.trim())   { email.style.borderColor = '#f53869';   errors.push('Email is required.'); }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.style.borderColor = '#f53869';
      errors.push('Please enter a valid email.');
    }
    if (!message.value.trim()) { message.style.borderColor = '#f53869'; errors.push('Message cannot be empty.'); }

    if (errors.length > 0) {
      errBox.textContent = errors[0];
      errBox.style.display = 'block';
      return;
    }

    // Show sending state
    btn.disabled = true;
    btn.textContent = 'Sending...';
    btn.style.opacity = '0.7';

    setTimeout(function() {
      // Hide form, show success
      document.getElementById('contactFormWrap').style.display = 'none';
      document.getElementById('contactSuccess').style.display = 'block';
      btn.disabled = false;
      btn.textContent = 'Send Message ✨';
      btn.style.opacity = '';
    }, 1200);
  }

  function resetContactForm() {
    document.getElementById('cf_name').value = '';
    document.getElementById('cf_email').value = '';
    document.getElementById('cf_message').value = '';
    document.getElementById('contactFormWrap').style.display = 'flex';
    document.getElementById('contactSuccess').style.display = 'none';
  }

const overlay   = document.getElementById('chatOverlay');
  const chatBody  = document.getElementById('chatBody');
  const chatInput = document.getElementById('chatInput');
  let chatStarted = false;

  const responses = {
    'frontend':      { text: `Great! ⚡ Maadesh is a skilled <strong>Frontend & Full-Stack Developer</strong>. He works with React, Next.js, TypeScript, Tailwind CSS, and Node.js — building fast, beautiful, accessible web experiences. Want to <strong>see his projects</strong> or <strong>collaborate</strong>?`, chips: ['📁 See Projects','🤝 Collaborate','🔧 His Skills'] },
    'cybersecurity': { text: `Maadesh is on an exciting journey into <strong class="cy">Cybersecurity</strong>! 🛡️ He's actively learning ethical hacking, network security, OWASP Top 10, and CTF challenges — aiming to build more <strong>secure applications</strong>.`, chips: ['🤝 Collaborate','📬 Contact Him','⚡ Frontend Dev'] },
    'data science':  { text: `Data Science is Maadesh's newest frontier! 📊 He's exploring <strong class="ds">Python, Pandas, Machine Learning, and Data Visualization</strong> — combining web dev with data-driven thinking to build smarter applications.`, chips: ['📁 See Projects','🤝 Collaborate','📬 Contact Him'] },
    'projects':      { text: `Maadesh has built: ⚡ an <strong>E-Commerce Dashboard</strong> (Full-Stack), 🛡️ a <strong>Vulnerability Scanner</strong> (Cybersecurity), and 📊 a <strong>Student Performance Predictor</strong> (Data Science). Want to collaborate or know more?`, chips: ['🤝 Collaborate','📬 Contact Him','👤 About Maadesh'] },
    'collaborate':   { text: `Maadesh <strong>loves to collaborate!</strong> 🤝 He's open to freelance projects, open-source, team-ups, or just a great tech conversation. Drop him a message and he'll reply fast! 😊`, chips: ['📬 Contact Him','📁 See Projects','🔧 His Skills'] },
    'skills':        { text: `Here's Maadesh's skill overview:<br><br>⚡ <strong>Frontend:</strong> React, Next.js, TypeScript, Tailwind<br>🔧 <strong>Backend:</strong> Node.js, Express, REST, GraphQL<br>🛡️ <strong class="cy">Cybersecurity:</strong> Ethical Hacking, OWASP, Nmap<br>📊 <strong class="ds">Data Science:</strong> Python, Pandas, ML, Seaborn`, chips: ['🤝 Collaborate','📁 See Projects','📬 Contact Him'] },
    'contact':       { text: `You can reach Maadesh at:<br><br>📧 <strong>maadesh@gmail.com</strong><br>💼 <strong>LinkedIn:</strong> linkedin.com/in/maadesh-rubiga<br>🐙 <strong>GitHub:</strong> github.com/maadesh-rubiga<br><br>He's super responsive — don't be shy! 😊`, chips: ['🤝 Collaborate','📁 See Projects','🔄 Start Over'] },
    'about':         { text: `Maadesh Rubiga is a passionate <strong>Full-Stack Developer</strong> with deep curiosity for <strong class="cy">Cybersecurity</strong> and <strong class="ds">Data Science</strong>. 🚀 He loves learning, collaborating, and solving real problems with technology.`, chips: ['🔧 His Skills','📁 Projects','📬 Contact Him'] },
    'default':       { text: `I might not have understood that perfectly, but I'm here to help! 😊 Here's what I can tell you about Maadesh:`, chips: ['⚡ Frontend Dev','🛡️ Cybersecurity','📊 Data Science','📬 Contact Him'] }
  };

  function openChat() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (!chatStarted) {
      chatStarted = true;
      chatBody.innerHTML = '';
      setTimeout(() => addBotMsg(`🎉 <strong>Welcome to Maadesh Rubiga's Portfolio!</strong>`), 400);
      setTimeout(() => showTyping(), 950);
      setTimeout(() => {
        removeTyping();
        addBotMsg(`Hi there! I'm here to tell you all about Maadesh — his skills, projects, and aspirations.<br><br><strong>How can I help you today?</strong> 😊`);
      }, 2300);
      setTimeout(() => addChips([
        {label:'⚡ Frontend & Full-Stack', cls:''},
        {label:'🛡️ Cybersecurity', cls:'cy-chip'},
        {label:'📊 Data Science', cls:'ds-chip'},
        {label:'🤝 Collaborate', cls:''},
        {label:'📁 Projects', cls:''},
        {label:'📬 Contact Him', cls:''},
      ]), 2500);
    }
  }

  function closeChat() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  overlay.addEventListener('click', e => { if (e.target === overlay) closeChat(); });

  // Wire all connect/contact buttons
  // Only open chat for contact/connect buttons — NOT "View My Work"
  document.querySelectorAll('.nav-hire').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); openChat(); });
  });
  // contact/connect href buttons → open chat
  document.querySelectorAll('a[href="#contact"]').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); openChat(); });
  });

  // "My Skills" → scroll to skills section
  document.querySelectorAll('a[href="#skills"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      document.getElementById('skills').scrollIntoView({ behavior: 'smooth' });
    });
  });

  function addBotMsg(html) {
    const d = document.createElement('div');
    d.className = 'msg msg-bot';
    d.innerHTML = `<div class="msg-avatar-sm">MR</div><div class="msg-bubble">${html}</div>`;
    chatBody.appendChild(d); scrollBottom();
  }
  function addUserMsg(text) {
    const d = document.createElement('div');
    d.className = 'msg msg-user';
    d.innerHTML = `<div class="msg-bubble">${text}</div>`;
    chatBody.appendChild(d); scrollBottom();
  }
  function addChips(chips) {
    const wrap = document.createElement('div');
    wrap.className = 'quick-replies';
    chips.forEach(c => {
      const b = document.createElement('button');
      b.className = `qr-chip ${c.cls}`; b.textContent = c.label;
      b.onclick = () => { wrap.remove(); handleReply(c.label); };
      wrap.appendChild(b);
    });
    chatBody.appendChild(wrap); scrollBottom();
  }
  function showTyping() {
    const d = document.createElement('div');
    d.className = 'msg msg-bot'; d.id = 'typingMsg';
    d.innerHTML = `<div class="msg-avatar-sm">MR</div><div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
    chatBody.appendChild(d); scrollBottom();
  }
  function removeTyping() { const t = document.getElementById('typingMsg'); if(t) t.remove(); }
  function scrollBottom() { setTimeout(()=>{ chatBody.scrollTop = chatBody.scrollHeight; }, 60); }

  function getResp(text) {
    const l = text.toLowerCase();
    if (l.includes('frontend')||l.includes('full')||l.includes('react')||l.includes('next')) return responses['frontend'];
    if (l.includes('cyber')||l.includes('hack')||l.includes('security')) return responses['cybersecurity'];
    if (l.includes('data')||l.includes('python')||l.includes('ml')||l.includes('machine')) return responses['data science'];
    if (l.includes('project')||l.includes('portfolio')||l.includes('work')) return responses['projects'];
    if (l.includes('collab')||l.includes('hire')||l.includes('team')||l.includes('together')) return responses['collaborate'];
    if (l.includes('skill')||l.includes('tech')||l.includes('know')) return responses['skills'];
    if (l.includes('contact')||l.includes('email')||l.includes('reach')||l.includes('hello')||l.includes('hi')||l.includes('hey')) return responses['contact'];
    if (l.includes('about')||l.includes('who')||l.includes('maadesh')) return responses['about'];
    if (l.includes('start')||l.includes('over')||l.includes('restart')) return null; // restart
    return responses['default'];
  }

  function handleReply(label) {
    addUserMsg(label);
    if (label.includes('Start Over')) {
      setTimeout(() => { chatBody.innerHTML = ''; chatStarted = false; openChat(); }, 400);
      return;
    }
    showTyping();
    setTimeout(() => {
      removeTyping();
      const r = getResp(label) || responses['default'];
      addBotMsg(r.text);
      if (r.chips) setTimeout(() => addChips(r.chips.map(c => ({
        label: c,
        cls: c.toLowerCase().includes('cyber') ? 'cy-chip' : c.toLowerCase().includes('data') ? 'ds-chip' : ''
      }))), 300);
    }, 900 + Math.random()*500);
  }

  function sendUserMessage() {
    const val = chatInput.value.trim();
    if (!val) return;
    chatInput.value = ''; chatInput.style.height = '';
    addUserMsg(val);
    if (val.toLowerCase().includes('start over') || val.toLowerCase().includes('restart')) {
      setTimeout(() => { chatBody.innerHTML = ''; chatStarted = false; openChat(); }, 400);
      return;
    }
    showTyping();
    setTimeout(() => {
      removeTyping();
      const r = getResp(val) || responses['default'];
      addBotMsg(r.text);
      if (r.chips) setTimeout(() => addChips(r.chips.map(c => ({
        label: c,
        cls: c.toLowerCase().includes('cyber') ? 'cy-chip' : c.toLowerCase().includes('data') ? 'ds-chip' : ''
      }))), 300);
    }, 900 + Math.random()*600);
  }


  /* ══ PROJECTS OVERLAY ══ */
  const projectsOverlay = document.getElementById('projectsOverlay');

  function openProjects() {
    projectsOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    projectsOverlay.scrollTop = 0;
  }

  function closeProjects() {
    projectsOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // "View My Work" buttons → open projects overlay
  document.querySelectorAll('a[href="#projects"]').forEach(btn => {
    // remove old scroll listener and open overlay instead
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopImmediatePropagation();
      openProjects();
    });
  });

  // Filter logic
  function filterProjects(domain, el) {
    document.querySelectorAll('.po-filter').forEach(f => {
      f.className = 'po-filter';
    });
    el.className = 'po-filter active-' + domain;
    document.querySelectorAll('.po-card').forEach(card => {
      if (domain === 'all' || card.dataset.domain === domain) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (projectsOverlay.classList.contains('open')) closeProjects();
      if (overlay.classList.contains('open')) closeChat();
    }
  });

  function handleKey(e) { if (e.key==='Enter' && !e.shiftKey) { e.preventDefault(); sendUserMessage(); } }
  function autoResize(el) { el.style.height='auto'; el.style.height=Math.min(el.scrollHeight,100)+'px'; }