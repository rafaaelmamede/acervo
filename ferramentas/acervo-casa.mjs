/* Aviso da Casa do Claude: conta ao Acervo o TIPO de atividade do Claude Code neste computador.
 * É chamado pelos hooks do Claude Code (~/.claude/settings.json) e lê o evento pela entrada padrão.
 * Só envia uma palavra (ex.: "escrevendo"). Nunca envia o pedido, nomes de arquivo, comandos ou respostas.
 * A senha do aviso fica em ~/.claude/acervo-casa.json, fora do repositório: {"url","apikey","chave"}
 * Nunca escreve na saída nem falha: não pode atrapalhar o Claude.
 */
import { readFileSync, writeFileSync } from 'node:fs';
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

async function main() {
  let txt = ''; for await (const p of process.stdin) txt += p;
  const a = atividade(JSON.parse(txt)); if (!a) return;
  const cfg = JSON.parse(readFileSync(join(pasta, 'acervo-casa.json'), 'utf8')), marca = join(pasta, 'acervo-casa-ultimo.json');
  let u = {}; try { u = JSON.parse(readFileSync(marca, 'utf8')); } catch { }
  if (u.a === a && Date.now() - u.t < REPETE_MS && a !== 'recebendo') return;
  writeFileSync(marca, JSON.stringify({ a, t: Date.now() }));
  await fetch(cfg.url + '/rest/v1/rpc/claude_ping', { method: 'POST', signal: AbortSignal.timeout(4000), headers: { 'content-type': 'application/json', apikey: cfg.apikey }, body: JSON.stringify({ p_chave: cfg.chave, p_atividade: a }) });
}
main().catch(() => { });
