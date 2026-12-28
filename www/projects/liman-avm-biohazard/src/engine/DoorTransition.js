/**
 * DoorTransition.js — Classic Resident Evil 1 First-Person Door Opening Sequence
 * Mirrors DoorSystem.cpp: dark void, 3D-perspective swinging door / sliding glass / escalator transition
 */

export class DoorTransition {
  constructor(overlayEl, canvasEl, captionEl, audio) {
    this.overlay = overlayEl;
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.caption = captionEl;
    this.audio = audio;
    this.active = false;
  }

  play(doorType = 'metal', targetLabel = '', onComplete) {
    if (this.active) return;
    this.active = true;
    this.overlay.classList.remove('hidden');
    this.caption.textContent = targetLabel;
    this.audio?.playDoor('open');

    const start = performance.now();
    const duration = 1250; // classic brisk RE1 door feel

    const draw = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const ctx = this.ctx;
      const W = this.canvas.width;
      const H = this.canvas.height;

      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, H);

      // Subtle atmospheric spotlight
      const grad = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 260);
      grad.addColorStop(0, 'rgba(38, 46, 62, 0.35)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const zoom = 1 + Math.max(0, t - 0.55) * 1.4;
      const openProg = Math.min(1, Math.max(0, (t - 0.15) / 0.65));
      const fadeOut = t > 0.78 ? 1 - (t - 0.78) / 0.22 : 1;

      ctx.save();
      ctx.globalAlpha = Math.max(0, fadeOut);
      ctx.translate(W / 2, H / 2);
      ctx.scale(zoom, zoom);

      if (doorType === 'escalator') {
        // Dark mall escalator steps moving forward
        ctx.strokeStyle = '#5c6b82';
        ctx.lineWidth = 2;
        for (let i = 0; i < 9; i++) {
          const prog = ((i / 9) + t * 1.2) % 1;
          const y = -130 + prog * 260;
          const w = 70 + prog * 210;
          ctx.fillStyle = i % 2 === 0 ? '#1b222e' : '#121720';
          ctx.fillRect(-w / 2, y, w, 18);
          ctx.strokeRect(-w / 2, y, w, 18);
        }
        // Glass railings
        ctx.strokeStyle = 'rgba(130, 180, 220, 0.45)';
        ctx.beginPath();
        ctx.moveTo(-45, -135); ctx.lineTo(-165, 145);
        ctx.moveTo(45, -135); ctx.lineTo(165, 145);
        ctx.stroke();
      } else if (doorType === 'glass') {
        // Mall automatic sliding glass doors parting
        ctx.strokeStyle = '#6c7c94';
        ctx.lineWidth = 4;
        ctx.strokeRect(-115, -150, 230, 300);

        const slide = openProg * 95;
        ctx.fillStyle = 'rgba(70, 105, 130, 0.32)';
        ctx.strokeStyle = '#9db4cc';
        ctx.lineWidth = 2;
        // Left panel
        ctx.fillRect(-112 - slide, -146, 110, 292);
        ctx.strokeRect(-112 - slide, -146, 110, 292);
        // Right panel
        ctx.fillRect(2 + slide, -146, 110, 292);
        ctx.strokeRect(2 + slide, -146, 110, 292);
      } else {
        // Classic RE1 swinging heavy door (metal / wood / cinema)
        const frameW = 190;
        const frameH = 290;
        ctx.strokeStyle = '#4e5868';
        ctx.lineWidth = 6;
        ctx.strokeRect(-frameW / 2, -frameH / 2, frameW, frameH);

        // Swinging leaf perspective foreshortening
        const leafW = frameW * Math.cos(openProg * Math.PI * 0.46);
        const skewY = openProg * 26;

        ctx.fillStyle =
          doorType === 'cinema' ? '#4a1219' :
          doorType === 'wood' ? '#3b281c' : '#26303d';
        ctx.strokeStyle =
          doorType === 'cinema' ? '#a83440' :
          doorType === 'wood' ? '#7a5840' : '#6b7e96';
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(-frameW / 2, -frameH / 2);
        ctx.lineTo(-frameW / 2 + leafW, -frameH / 2 - skewY);
        ctx.lineTo(-frameW / 2 + leafW, frameH / 2 + skewY);
        ctx.lineTo(-frameW / 2, frameH / 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Metallic handle
        if (leafW > 20) {
          ctx.fillStyle = '#d4b46a';
          ctx.fillRect(-frameW / 2 + leafW - 20, -4, 12, 8);
        }
      }

      ctx.restore();

      if (t < 1) {
        requestAnimationFrame(draw);
      } else {
        this.overlay.classList.add('hidden');
        this.active = false;
        onComplete?.();
      }
    };

    requestAnimationFrame(draw);
  }
}
