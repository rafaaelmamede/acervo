// Toca-discos da barra: guarda no Acervo uma música cuja capa não foi encontrada, com a imagem do próprio player.
// Confere a chave do player aqui (por isso não pede login). Só acrescenta: não lê, não edita e não apaga nada além da imagem que acabou de enviar.
import { createClient } from 'npm:@supabase/supabase-js@2';

const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const diz = (v: unknown, status = 200) => new Response(JSON.stringify(v), { status, headers: { 'content-type': 'application/json' } });
const MAX = 700_000; // tamanho do pedido, com a imagem em base64

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return diz('só POST', 405);
  let d: Record<string, unknown>;
  try {
    const t = await req.text(); // lê tudo antes de responder: recusar no meio deixa quem pediu esperando
    if (t.length > MAX) return diz('grande demais', 413);
    d = JSON.parse(t);
  } catch { return diz('pedido inválido', 400); }

  const soma = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(d?.p_chave ?? ''))));
  const hash = [...soma].map((b) => b.toString(16).padStart(2, '0')).join('');
  const { data: k, error: ek } = await sb.from('player_key').select('id').eq('hash', hash).maybeSingle();
  if (ek) return diz('falhou', 500);
  if (!k) return diz('recusado', 401);

  let img: Uint8Array;
  try { img = Uint8Array.from(atob(String(d.imagem ?? '')), (c) => c.charCodeAt(0)); } catch { return diz('imagem inválida', 400); }
  if (img.length < 500 || img[0] !== 0xff || img[1] !== 0xd8 || img[2] !== 0xff) return diz('imagem inválida', 400);

  const nome = crypto.randomUUID() + '.jpg';
  const { error: eu } = await sb.storage.from('midia').upload(nome, img, { contentType: 'image/jpeg', cacheControl: '31536000' });
  if (eu) return diz('falhou', 500);
  const { data, error } = await sb.rpc('musica_da_barra', {
    p_chave: d.p_chave, p_titulo: d.p_titulo, p_artista: d.p_artista, p_nota: d.p_nota, p_texto: d.p_texto, p_data: d.p_data, p_capa: nome,
  });
  if (error || data !== 'foi') await sb.storage.from('midia').remove([nome]); // não entrou: a imagem não fica sobrando
  if (error) return diz('não guardada', 422);
  return diz(data);
});
