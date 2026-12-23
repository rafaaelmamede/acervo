/* Sons do jogo da Casa, feitos na hora com Web Audio (nenhum arquivo). Baixinhos, e só tocam depois de um toque ou tecla. */
let A = null, saida = null, ruido = null, ligado = true; const laços = {};
function abre() {
  if (!A) { const X = window.AudioContext || window.webkitAudioContext; if (!X) return false; A = new X(); saida = A.createGain(); saida.gain.value = .22; saida.connect(A.destination); ruido = A.createBuffer(1, A.sampleRate, A.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  if (A.state === 'suspended') A.resume(); return true;
}
function nota(f, q = 0, dur = .16, tipo = 'triangle', v = .5, f2 = f) { const t = A.currentTime + q, o = A.createOscillator(), g = A.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(saida); o.start(t); o.stop(t + dur + .02); }
function chiado(q = 0, dur = .12, f = 1200, v = .4, tipo = 'bandpass') { const t = A.currentTime + q, s = A.createBufferSource(), b = A.createBiquadFilter(), g = A.createGain(); s.buffer = ruido; s.loop = true; b.type = tipo; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(b).connect(g).connect(saida); s.start(t, Math.random()); s.stop(t + dur + .02); }
const SONS = {
  passo() { chiado(0, .06, 420 + Math.random() * 160, .16); }, coleta() { nota(660, 0, .1); nota(990, .08, .16); }, puxa() { chiado(0, .09, 900, .25); }, bate() { nota(1500, 0, .08, 'square', .12, 700); chiado(0, .05, 3000, .3); }, esfrega() { chiado(0, .07, 2400, .2); },
  poe() { nota(300, 0, .22, 'sine', .7, 90); chiado(.03, .25, 900, .3); }, bolha() { nota(180 + Math.random() * 200, 0, .12, 'sine', .3, 480 + Math.random() * 300); }, pilao() { nota(120, 0, .1, 'sine', .8, 70); chiado(0, .06, 1500, .3); }, fole() { chiado(0, .22, 500, .5, 'lowpass'); },
  agua() { chiado(0, .1, 1700 + Math.random() * 600, .16); }, certo() { nota(523, 0, .12); nota(659, .09, .12); nota(784, .18, .22); }, erro() { nota(220, 0, .18, 'sawtooth', .2, 150); nota(160, .14, .24, 'sawtooth', .2, 100); }, letra() { nota(440 + Math.random() * 300, 0, .1, 'sine', .4); },
  chega() { nota(587, 0, .3, 'sine', .5); nota(440, .22, .4, 'sine', .5); }, efeito() { for (let i = 0; i < 9; i++) nota(500 + i * 130, i * .06, .3, 'sine', .22); }, vitoria() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, i * .13, .26, 'triangle', .45)); }, joga() { chiado(0, .3, 1400, .25); nota(300, .32, .2, 'sine', .5, 110); }, fisga() { nota(880, 0, .1, 'square', .2); nota(880, .14, .1, 'square', .2); }, manivela() { chiado(0, .03, 3500, .25); }
};
export const som = n => { if (!ligado || document.hidden || !A || A.state !== 'running') return; try { SONS[n]?.(); } catch (e) { } };
export function liga(b) { ligado = b; if (!b) for (const k in laços) laço(k, 0); }
export function laço(k, v) { // chuva e fogo: chiado contínuo, com volume
  if (!A || (!ligado && v)) return; let l = laços[k]; if (!l) { if (!v) return; const s = A.createBufferSource(), b = A.createBiquadFilter(), g = A.createGain(); s.buffer = ruido; s.loop = true; b.type = k === 'chuva' ? 'highpass' : 'lowpass'; b.frequency.value = k === 'chuva' ? 2600 : 420; g.gain.value = 0; s.connect(b).connect(g).connect(saida); s.start(); l = laços[k] = g; } l.gain.setTargetAtTime(v, A.currentTime, .4);
}
for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => { if (ligado) abre(); }, { passive: true });
document.addEventListener('visibilitychange', () => { if (!A) return; if (document.hidden) A.suspend(); else if (ligado) A.resume(); });
