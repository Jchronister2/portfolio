(() => {
  const canvas = document.querySelector('.hero-canvas');
  const layer = document.querySelector('.hero-node-layer');
  const projects = window.PORTFOLIO_PROJECTS || [];
  if (!canvas || !layer || projects.length === 0) return;

  const colors = ['#48b4aa', '#df5938', '#4a7fec', '#e4b838', '#48b4aa', '#c89428'];
  const desktopPositions = [
    [72, 19],
    [78, 43],
    [58, 68],
    [33, 23],
    [22, 66],
    [87, 76]
  ];
  const mobilePositions = [
    [54, 50],
    [68, 63],
    [10, 56],
    [20, 72],
    [0, 0],
    [0, 0]
  ];
  const ctx = canvas.getContext('2d');
  const nodes = [];
  let pointer = { x: 0, y: 0, active: false };
  let width = 0;
  let height = 0;
  let dpr = 1;

  projects.forEach((project, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hero-node';
    button.dataset.projectId = project.id;
    button.style.setProperty('--node-color', colors[index]);
    button.innerHTML = `<span class="hero-node-dot"></span><span class="hero-node-label">${project.shortTitle}</span>`;
    button.setAttribute('aria-label', `Open ${project.title} project details`);
    button.addEventListener('click', () => window.openPortfolioProject?.(project.id, button));
    layer.appendChild(button);
    nodes.push(button);
  });

  function currentPositions() {
    return width <= 680 ? mobilePositions : desktopPositions;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    currentPositions().forEach(([x, y], index) => {
      nodes[index].style.left = `${x}%`;
      nodes[index].style.top = `${y}%`;
    });
    draw();
  }

  function nodeCenter(node) {
    const layerRect = layer.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    return {
      x: rect.left - layerRect.left + rect.width / 2,
      y: rect.top - layerRect.top + rect.height / 2
    };
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
    for (let x = 0; x <= width; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height * 0.82);
      ctx.stroke();
    }
    for (let y = 0; y <= height * 0.82; y += 44) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    const visibleNodes = nodes.filter((node) => getComputedStyle(node).display !== 'none');
    const points = visibleNodes.map(nodeCenter);

    ctx.lineWidth = 1;
    points.forEach((point, index) => {
      const next = points[(index + 1) % points.length];
      ctx.beginPath();
      ctx.moveTo(point.x, point.y);
      const bendX = (point.x + next.x) / 2 + (pointer.active ? (pointer.x - width / 2) * 0.025 : 0);
      const bendY = (point.y + next.y) / 2 + (pointer.active ? (pointer.y - height / 2) * 0.025 : 0);
      ctx.quadraticCurveTo(bendX, bendY, next.x, next.y);
      ctx.strokeStyle = 'rgba(158, 188, 181, 0.34)';
      ctx.stroke();
    });

    points.forEach((point, index) => {
      ctx.beginPath();
      ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = colors[index];
      ctx.fill();
    });
  }

  layer.addEventListener('pointermove', (event) => {
    if (document.documentElement.dataset.motion === 'reduced') return;
    const rect = layer.getBoundingClientRect();
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true };
    draw();
  });

  layer.addEventListener('pointerleave', () => {
    pointer.active = false;
    draw();
  });

  new ResizeObserver(resize).observe(canvas);
})();
