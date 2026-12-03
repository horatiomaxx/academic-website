import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, ExternalLink, FileText, GraduationCap, Mail, Sparkles } from 'lucide-react';
import { academicProfile } from '../data/profile';

interface HeroProps {
  darkMode: boolean;
}

export const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  const [principalN, setPrincipalN] = useState<number>(10);
  const [microwaveDrive, setMicrowaveDrive] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phase = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.min(Math.floor(rect.width * dpr), 2000));
      const targetH = Math.max(1, Math.min(Math.floor(rect.height * dpr), 1200));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.save();
      ctx.scale(dpr, dpr);

      const w = targetW / dpr;
      const h = targetH / dpr;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.52;

      // Cavity mirror arcs
      const mirrorColor = darkMode ? 'rgba(242, 236, 225, 0.25)' : 'rgba(32, 29, 24, 0.22)';
      ctx.strokeStyle = mirrorColor;
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.arc(cx + w * 0.52, cy, w * 0.85, Math.PI - 0.24, Math.PI + 0.24);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx - w * 0.52, cy, w * 0.85, -0.24, 0.24);
      ctx.stroke();

      // Optical cavity standing-wave mode
      const cavityAmp = 14 + (principalN - 5) * 1.1;
      ctx.beginPath();
      for (let x = 28; x <= w - 28; x += 2) {
        const norm = (x - 28) / (w - 56);
        const envelope = Math.sin(norm * Math.PI);
        const standing = Math.sin(norm * Math.PI * 8) * Math.cos(phase * 1.8);
        const mwMod = microwaveDrive ? 0.35 * Math.sin(norm * Math.PI * 3 - phase * 2.6) : 0;
        const y = cy + (standing + mwMod) * cavityAmp * envelope;
        if (x === 28) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = darkMode ? 'rgba(154, 116, 61, 0.55)' : 'rgba(47, 82, 122, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Cu2O Rydberg exciton orbital rings (radius scales visually with n)
      const maxRadius = Math.min(w, h) * 0.36;
      const scaledR = 16 + ((principalN - 4) / 12) * (maxRadius - 16);

      // Soft glow representing Cu2O crystal exciton cloud
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, scaledR * 1.25);
      if (darkMode) {
        grad.addColorStop(0, 'rgba(185, 82, 66, 0.42)');
        grad.addColorStop(0.55, 'rgba(47, 82, 122, 0.22)');
        grad.addColorStop(1, 'rgba(19, 18, 16, 0)');
      } else {
        grad.addColorStop(0, 'rgba(139, 58, 47, 0.28)');
        grad.addColorStop(0.55, 'rgba(47, 82, 122, 0.14)');
        grad.addColorStop(1, 'rgba(244, 239, 228, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, scaledR * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // P-exciton angular probability lobes (yellow exciton series in Cu2O is p-like!)
      const lobes = 2;
      ctx.beginPath();
      for (let theta = 0; theta <= Math.PI * 2 + 0.05; theta += 0.03) {
        const angular = Math.abs(Math.cos(theta + (microwaveDrive ? Math.sin(phase) * 0.22 : 0)));
        const radialRipple = 1 + 0.08 * Math.sin(principalN * theta * 0.5 + phase * 2);
        const r = scaledR * (0.28 + 0.72 * Math.pow(angular, 0.85)) * radialRipple;
        const px = cx + r * Math.cos(theta);
        const py = cy + r * Math.sin(theta) * (lobes ? 0.88 : 1);
        if (theta === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = darkMode ? '#e0a96d' : '#8b3a2f';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Dressed sideband contour when Microwave Drive is active
      if (microwaveDrive) {
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        for (let theta = 0; theta <= Math.PI * 2 + 0.05; theta += 0.04) {
          const angular = Math.abs(Math.sin(theta - Math.cos(phase) * 0.2));
          const r = scaledR * 0.86 * (0.3 + 0.7 * angular);
          const px = cx + r * Math.cos(theta);
          const py = cy + r * Math.sin(theta) * 0.88;
          if (theta === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = darkMode ? 'rgba(116, 162, 214, 0.65)' : 'rgba(47, 82, 122, 0.65)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Central electron-hole core
      ctx.fillStyle = darkMode ? '#f2ece1' : '#201d18';
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      phase += 0.025;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [principalN, microwaveDrive, darkMode]);

  // Approximate yellow-series Cu2O Rydberg exciton Bohr scaling (~1.1 nm * n^2 rough illustrative radius)
  const approxRadiusNm = Math.round(1.1 * principalN * principalN);
  const bindingEnergyMeV = (92 / (principalN * principalN)).toFixed(2);

  return (
    <section className="relative border-b border-line/90 py-12 sm:py-16 lg:py-20 dark:border-night-line">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Editorial Column */}
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-oxblood dark:text-brass">
            {academicProfile.credentials}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl dark:text-night-ink">
            {academicProfile.name}
          </h1>
          <p className="mt-3 font-serif text-xl text-ink-soft sm:text-2xl dark:text-night-soft">
            {academicProfile.role}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg dark:text-night-soft">
            {academicProfile.heroTagline}
          </p>

          {/* Resource Links */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={academicProfile.links.scholar}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:bg-cobalt hover:border-cobalt dark:border-paper dark:bg-paper dark:text-night dark:hover:bg-brass dark:hover:border-brass"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Google Scholar</span>
              <ExternalLink className="h-3 w-3 opacity-75" />
            </a>
            <a
              href={academicProfile.links.orcid}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-line bg-paper-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-moss hover:text-moss dark:border-night-line dark:bg-night-card dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
            >
              <span className="font-mono text-[11px] font-bold text-moss dark:text-brass">iD</span>
              <span>ORCID</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={academicProfile.links.arxiv}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-line bg-paper-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-oxblood hover:text-oxblood dark:border-night-line dark:bg-night-card dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>arXiv Papers</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href="#publications"
              className="inline-flex items-center gap-2 border border-line bg-paper-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night-card dark:text-night-ink"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Publications (6)</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-line bg-paper-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink dark:border-night-line dark:bg-night-card dark:text-night-ink"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </a>
          </div>
        </div>

        {/* Interactive Cu2O Rydberg Cavity Card */}
        <div className="lg:col-span-5">
          <div className="rounded-sm border border-line bg-paper-card p-4 shadow-[0_20px_50px_rgba(32,29,24,0.08)] dark:border-night-line dark:bg-night-card dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-line/70 pb-2.5 dark:border-night-line">
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-oxblood dark:text-brass" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-soft dark:text-night-soft">
                  Cu₂O Cavity–Exciton Mode
                </span>
              </div>
              <span className="font-mono text-[11px] text-cobalt dark:text-brass">
                |{principalN}P⟩ Yellow Series
              </span>
            </div>

            <div className="relative mt-3 h-56 w-full overflow-hidden rounded-sm border border-line/60 bg-paper/70 dark:border-night-line dark:bg-night/70">
              <canvas
                ref={canvasRef}
                style={{ width: '100%', height: '100%', display: 'block' }}
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 flex justify-between font-mono text-[10px] text-ink-muted dark:text-night-muted">
                <span>r_n ≈ {approxRadiusNm} nm</span>
                <span>E_b ≈ {bindingEnergyMeV} meV</span>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="mt-3.5 space-y-2.5 pt-1">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="rydberg-n"
                  className="font-mono text-xs text-ink-soft dark:text-night-soft"
                >
                  Principal state <strong className="text-ink dark:text-night-ink">n = {principalN}</strong>
                </label>
                <input
                  id="rydberg-n"
                  type="range"
                  min={5}
                  max={16}
                  value={principalN}
                  onChange={(e) => setPrincipalN(Number(e.target.value))}
                  className="h-1.5 w-36 cursor-pointer accent-oxblood dark:accent-brass"
                />
              </div>

              <div className="flex items-center justify-between border-t border-line/60 pt-2.5 dark:border-night-line">
                <span className="text-xs text-ink-muted dark:text-night-muted">
                  Microwave dressing (Ω_MW)
                </span>
                <button
                  type="button"
                  onClick={() => setMicrowaveDrive((prev) => !prev)}
                  className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    microwaveDrive
                      ? 'border-cobalt bg-cobalt/10 text-cobalt dark:border-brass dark:bg-brass/15 dark:text-brass'
                      : 'border-line text-ink-muted dark:border-night-line dark:text-night-muted'
                  }`}
                >
                  {microwaveDrive ? 'ON · Hybridised' : 'OFF · Bare P-State'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
