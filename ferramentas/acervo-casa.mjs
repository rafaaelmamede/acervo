/* Aviso da Casa do Claude: conta ao Acervo o TIPO de atividade do Claude Code neste computador.
 * É chamado pelos hooks do Claude Code (~/.claude/settings.json) e lê o evento pela entrada padrão.
 * Só envia uma palavra (ex.: "escrevendo"). Nunca envia o pedido, nomes de arquivo, comandos ou respostas.
 * A cada pedido seu, abre também a janelinha da Casa (Chrome ou Edge), se ela não estiver aberta.
 * As chaves ficam em ~/.claude/acervo-casa.json, fora do repositório:
 *   {"url","apikey","chave","leitura","pagina"} ("leitura" só lê a atividade; "janela": false desliga a janelinha)
 * Nunca escreve na saída nem falha: não pode atrapalhar o Claude.
 */
import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';

const pasta = process.env.ACERVO_CASA || join(homedir(), '.claude');
const REPETE_MS = 15000; // a mesma atividade só é reenviada depois disso

export function atividade(e) {
  switch (e.hook_event_name) {
    case 'UserPromptSubmit': return 'recebendo';
    case 'PermissionRequest': return 'esperando';
    case 'Stop': return 'pronto';
    case 'SessionEnd': return 'descansando';
    case 'PreToolUse': break;
    default: return null;
  }
  const t = e.tool_name || '';
  if (/AskUserQuestion|ExitPlanMode/.test(t)) return 'esperando';
  if (/browser|chrome|preview|computer-use/i.test(t)) return 'testando';
  if (/^(Edit|Write|MultiEdit|NotebookEdit)$/.test(t)) return 'escrevendo';
  if (/^(Read|Skill|ReadMcpResourceTool)$/.test(t)) return 'lendo';
  if (/^(Grep|Glob|WebSearch|WebFetch|ToolSearch)$/.test(t)) return 'pesquisando';
  if (/^(Bash|PowerShell)$/.test(t) || /supabase|execute_sql|terminal/i.test(t)) return 'executando';
  return 'pensando';
}

/* A janelinha usa um perfil próprio do navegador. Enquanto está aberta, o navegador segura o arquivo "lockfile" do perfil. */
function janela(cfg) {
  if (cfg.janela === false || !cfg.leitura || process.platform !== 'win32') return;
  const perfil = join(pasta, 'acervo-casa-janela'), trava = join(perfil, 'lockfile');
  if (existsSync(trava)) { try { unlinkSync(trava); } catch { return; } } // não deu para apagar: já está aberta
  const P = process.env, nav = [[P.ProgramFiles, 'Google/Chrome/Application/chrome.exe'], [P['ProgramFiles(x86)'], 'Google/Chrome/Application/chrome.exe'], [P.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'], [P['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'], [P.ProgramFiles, 'Microsoft/Edge/Application/msedge.exe']].filter(([a]) => a).map(([a, b]) => join(a, b)).find(existsSync);
  if (!nav) return;
  const pag = (cfg.pagina || 'https://rafaaelmamede.github.io/acervo/') + '?abertura=0&janela=1#casa~' + cfg.leitura;
  spawn(nav, ['--app=' + pag, '--user-data-dir=' + perfil, '--no-first-run', '--no-default-browser-check', '--disable-sync', '--window-size=480,600'], { detached: true, stdio: 'ignore' }).unref();
}

async function main() {
  let txt = ''; for await (const p of process.stdin) txt += p;
  const e = JSON.parse(txt), a = atividade(e); if (!a) return;
  const cfg = JSON.parse(readFileSync(join(pasta, 'acervo-casa.json'), 'utf8')), marca = join(pasta, 'acervo-casa-ultimo.json');
  if (a === 'recebendo' && !/^\s*</.test(e.prompt || '')) try { janela(cfg); } catch { } // avisos automáticos começam com "<" e não abrem a janela
  let u = {}; try { u = JSON.parse(readFileSync(marca, 'utf8')); } catch { }
  if (u.a === a && Date.now() - u.t < REPETE_MS && a !== 'recebendo') return;
  writeFileSync(marca, JSON.stringify({ a, t: Date.now() }));
  await fetch(cfg.url + '/rest/v1/rpc/claude_ping', { method: 'POST', signal: AbortSignal.timeout(4000), headers: { 'content-type': 'application/json', apikey: cfg.apikey }, body: JSON.stringify({ p_chave: cfg.chave, p_atividade: a }) });
}
main().catch(() => { });
