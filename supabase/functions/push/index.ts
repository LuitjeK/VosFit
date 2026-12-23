// VosFit: verstuurt meldingen over uitdagingen en samen trainen. Wordt alleen door de database aangeroepen.
import webpush from 'npm:web-push@3.6.7';

const URL_ = Deno.env.get('SUPABASE_URL')!, KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const rpc = async (fn: string, args: unknown = {}) => {
  const r = await fetch(`${URL_}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error(`${fn}: ${r.status}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
};

// Zelfde lijst en volgorde als MSG in index.html
const MSG = ['Je bank heeft gebeld. Hij wil even van je af.', 'De piste vroeg of je nog komt. Ik zei: twijfelachtig.', 'Breaking news: jouw spieren zijn als vermist opgegeven.', 'Zelfs een sneeuwpop beweegt meer dan jij vandaag.', 'Leuk dat je de app hebt. Nu nog gebruiken.', 'Je skibroek kijkt je teleurgesteld aan.', 'Ik zou zeggen: rust lekker uit. Maar je hebt al genoeg gerust.', 'Kom op, of ben je bang voor je eigen record?', 'Je vos verveelt zich dood. Doe er wat aan.', 'Spoiler: de berg wordt niet kleiner als je blijft zitten.', 'Ik geloof in je. Een klein beetje. Bewijs het maar.', 'Even checken of je nog leeft. Bewijs het met een oefening.', 'Netflix kan heus wel even zonder je.', 'Tik tak. Je spieren wachten.'];
const KN: Record<string, string> = { plank: 'plank-ladder', plankrec: 'plank', muurzit: 'muurzit', zijplank: 'zijplank', eenbeen: 'op één been', training: 'een training' };

// deno-lint-ignore no-explicit-any
function text(q: any) {
  if (q.type === 'samen') return { title: `Samen getraind met ${q.from}!`, body: 'Tik om de training ook bij jou mee te tellen.' };
  const k = KN[q.kind] ?? 'een training';
  if (q.type === 'dare') return { title: `${q.from} daagt je uit: ${k}!`, body: MSG[q.msg] ?? 'Laat zien wat je kunt.' };
  const title = `${q.to} deed jouw uitdaging!`;
  if (q.kind === 'training') return { title, body: 'De training zit erop. Nu jij weer.' };
  if (q.kind === 'plank') return { title, body: `Plank-ladder gehaald, niveau ${q.value ?? 0}.` };
  const v = q.value ?? 0, K = k[0].toUpperCase() + k.slice(1);
  if (q.prev == null) return { title, body: `${K}: ${v} seconden.` };
  return { title, body: v > q.prev ? `${K}: ${v} seconden, een nieuw record (was ${q.prev})!` : `${K}: ${v} seconden. Record blijft ${q.prev}, net niet.` };
}

Deno.serve(async (req) => {
  try {
    let cfg = await rpc('_push_cfg');
    if (!cfg?.push_hook || req.headers.get('x-push-hook') !== cfg.push_hook) return new Response('nee', { status: 401 });
    if (!cfg.push_pub) { // eerste keer: sleutels maken, ze blijven in de kluis van de database
      const k = webpush.generateVAPIDKeys();
      await rpc('_push_init', { p_pub: k.publicKey, p_priv: k.privateKey });
      cfg = await rpc('_push_cfg');
    }
    const vapidDetails = { subject: 'https://luitjek.github.io/VosFit/', publicKey: cfg.push_pub, privateKey: cfg.push_priv };
    const done: number[] = [], gone = new Set<number>(), codes: number[] = [];
    for (const q of await rpc('_push_claim')) {
      const payload = JSON.stringify({ ...text(q), tag: `${q.type}-${q.dare}`, mid: q.mid, naar: q.type === 'samen' ? 'samen' : '' });
      const res = await Promise.all(q.subs.map(async (s: { id: number; endpoint: string; p256dh: string; auth: string }) => {
        try {
          const d = webpush.generateRequestDetails({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { vapidDetails, TTL: 86400, urgency: 'high' });
          const r = await fetch(d.endpoint, { method: 'POST', headers: d.headers as Record<string, string>, body: d.body, redirect: 'manual', signal: AbortSignal.timeout(8000) });
          await r.body?.cancel();
          codes.push(r.status);
          if (r.status === 404 || r.status === 410) { gone.add(s.id); return 'weg'; }
          return r.ok ? 'ok' : 'fout';
        } catch (e) { console.error('push', (e as Error).message); return 'fout'; }
      }));
      // klaar als er minstens één aankwam of er niets meer te proberen is; anders volgt een nieuwe poging
      if (res.includes('ok') || !res.includes('fout')) done.push(q.id);
    }
    if (done.length || gone.size) await rpc('_push_done', { p_ids: done, p_gone: [...gone] });
    return Response.json({ klaar: done.length, codes });
  } catch (e) {
    console.error((e as Error).message);
    return new Response('fout', { status: 500 });
  }
});
