// Função Vercel: recebe os pedidos do site e envia-os pelo Google Workspace da NOXX.
// Variáveis de ambiente (Vercel > Settings > Environment Variables):
//   SMTP_USER  conta Google que envia (ex.: financeiro@noxx.pt)
//   SMTP_PASS  palavra-passe de app dessa conta (16 letras, sem espaços)
//   MAIL_TO    destino dos pedidos (por omissão = SMTP_USER)
const nodemailer = require('nodemailer');

const SITE = 'https://noxx-site.vercel.app';
const NAVY = '#16385F', BLUE = '#375F8D', OLIVE = '#869E4F', GREY = '#F3F5F8';
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (v, n) => String(v == null ? '' : v).slice(0, n).trim();
const okEmail = e => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e);

function shell(title, intro, rows, foot) {
  const tr = rows.map(([k, v], i) => `<tr><td style="padding:12px 16px;width:38%;font:600 13px Arial,sans-serif;color:${BLUE};vertical-align:top;background:${i % 2 ? '#fff' : GREY}">${esc(k)}</td><td style="padding:12px 16px;font:15px Arial,sans-serif;color:#1d2733;vertical-align:top;background:${i % 2 ? '#fff' : GREY};white-space:pre-wrap">${esc(v)}</td></tr>`).join('');
  return `<!doctype html><html lang="pt"><body style="margin:0;background:#e9edf2;padding:24px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff">
<tr><td style="background:${NAVY};padding:26px 32px"><img src="${SITE}/img/email-logo.png" width="120" alt="NOXX · Accounting for Life" style="display:block;border:0"></td></tr>
<tr><td style="height:4px;background:${OLIVE};line-height:4px;font-size:0">&nbsp;</td></tr>
<tr><td style="padding:30px 32px 8px"><h1 style="margin:0 0 10px;font:700 22px Arial,sans-serif;color:${NAVY}">${esc(title)}</h1><p style="margin:0;font:15px/1.55 Arial,sans-serif;color:#4a5866">${intro}</p></td></tr>
<tr><td style="padding:18px 32px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #dde3ea">${tr}</table></td></tr>
<tr><td style="padding:18px 32px 30px;font:13px/1.5 Arial,sans-serif;color:#6b7785">${foot}</td></tr>
<tr><td style="background:${NAVY};padding:18px 32px;font:12px/1.6 Arial,sans-serif;color:#c9d4e1">NOXX Accounting for Life &amp; Partners, Lda · Rua Castilho 13D, 3.º B, 1250-066 Lisboa<br>+351 213 536 538 · noxx@noxx.pt</td></tr>
</table></td></tr></table></body></html>`;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ success: false, message: 'Método não permitido' });
  const user = process.env.SMTP_USER, pass = process.env.SMTP_PASS;
  if (!user || !pass) return res.status(503).json({ success: false, message: 'Envio ainda não configurado' });
  let d = req.body;
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch { d = {}; } }
  d = d || {};
  if (d._honey) return res.status(200).json({ success: true }); // robô
  const tipo = d.tipo === 'newsletter' ? 'newsletter' : 'proposta';
  const email = clip(d['E-mail'], 200);
  if (!okEmail(email)) return res.status(400).json({ success: false, message: 'E-mail inválido' });

  const skip = new Set(['tipo', '_honey', '_subject', '_replyto', 'Como responder']);
  const rows = Object.entries(d).filter(([k]) => !skip.has(k) && !k.startsWith('_')).slice(0, 30).map(([k, v]) => [clip(k, 60), clip(v, 4000)]);
  const to = process.env.MAIL_TO || user;
  const tx = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000 });

  try {
    if (tipo === 'newsletter') {
      await tx.sendMail({
        from: { name: 'Site NOXX · Newsletter', address: user }, to, replyTo: email,
        subject: 'Nova subscrição da newsletter · ' + email,
        html: shell('Nova subscrição da newsletter', 'Alguém pediu para receber a newsletter da NOXX através do site.', rows, 'Guarde este e-mail como registo do consentimento.')
      });
      return res.status(200).json({ success: true });
    }
    const nome = clip(d.Nome, 120) || 'Cliente';
    const servico = clip(d['Serviço pretendido'], 120);
    // e-mail "normal", escrito como se fosse o cliente (remetente com o nome dele, Responder vai para ele)
    const g = k => clip(d[k], 4000);
    const has = k => g(k) && !/^\(.*\)$/.test(g(k)) && g(k) !== 'Prefiro não indicar' && g(k) !== 'Indiferente';
    const linhas = [];
    linhas.push('Bom dia,', '');
    linhas.push(`Chamo-me ${nome}${has('Empresa') ? ', da ' + g('Empresa') : ''}${has('NIF / NIPC') ? ' (NIF ' + g('NIF / NIPC') + ')' : ''}, e gostaria de pedir uma proposta para: ${servico || 'serviços de contabilidade'}.`);
    if (has('Perfil')) linhas.push(`Perfil: ${g('Perfil')}.`);
    if (has('Mensagem')) linhas.push('', g('Mensagem'));
    const extra = [];
    if (has('N.º de trabalhadores')) extra.push(`N.º de trabalhadores: ${g('N.º de trabalhadores')}`);
    if (has('Documentos por mês')) extra.push(`Faturas/documentos por mês: ${g('Documentos por mês')}`);
    if (extra.length) linhas.push('', ...extra);
    linhas.push('');
    const pref = [has('Contacto preferido') ? g('Contacto preferido').toLowerCase() : '', has('Melhor horário') ? g('Melhor horário').toLowerCase() : ''].filter(Boolean).join(', ');
    if (pref) linhas.push(`Prefiro ser contactado/a ${pref}.`);
    linhas.push(`E-mail: ${email}${has('Telefone') ? ' · Telefone: ' + g('Telefone') : ''}`);
    linhas.push('', 'Obrigado,', nome);
    const corpo = linhas.join('\n');
    const meta = `Enviado pelo formulário do site · Ref. ${g('Referência')} · ${g('Recebido em')} · ${g('Dispositivo')} · clicou em: ${g('Clicou em')} · veio de: ${g('Chegou ao site por')} · consentimento RGPD: sim`;
    const pInterno = tx.sendMail({
      from: { name: nome, address: user }, sender: user, to, replyTo: { name: nome, address: email },
      subject: `Pedido de proposta · ${servico || 'Contabilidade'}${has('Empresa') ? ' · ' + g('Empresa') : ''}`,
      text: corpo + '\n\n--\n' + meta,
      html: `<div style="font:15px/1.6 Arial,sans-serif;color:#202124;white-space:pre-wrap">${esc(corpo)}</div><p style="margin-top:28px;padding-top:10px;border-top:1px solid #e0e0e0;font:12px/1.5 Arial,sans-serif;color:#8a8f98">${esc(meta)}</p>`
    });
    // confirmação para o cliente (se falhar, o pedido já foi entregue)
    const en = d['Idioma do site'] === 'Inglês';
    const primeiro = nome.split(/\s+/)[0];
    const pConf = tx.sendMail({
        from: { name: 'NOXX Accounting for Life', address: user }, to: { name: nome, address: email },
        subject: en ? 'We received your request · NOXX' : 'Recebemos o seu pedido · NOXX',
        html: shell(en ? `Thank you, ${primeiro}` : `Obrigado, ${primeiro}`,
          en ? 'We received your proposal request and will reply on business days (Mon–Fri, 9:00–18:00). Here is a summary of what you sent us:'
             : 'Recebemos o seu pedido de proposta e respondemos em dias úteis (segunda a sexta, 9h–18h). Fica aqui o resumo do que nos enviou:',
          rows.filter(([k]) => ['Nome', 'E-mail', 'Telefone', 'Empresa', 'Perfil', 'Serviço pretendido', 'Mensagem', 'Referência'].includes(k)),
          en ? 'If you need to add anything, simply reply to this e-mail.' : 'Se precisar de acrescentar alguma coisa, basta responder a este e-mail.')
      });
    // os dois e-mails seguem em paralelo; a confirmação pode falhar sem afetar o pedido
    const [ri, rc] = await Promise.allSettled([pInterno, pConf]);
    if (rc.status === 'rejected') console.warn('confirmação falhou', rc.reason && rc.reason.message);
    if (ri.status === 'rejected') throw ri.reason;
    return res.status(200).json({ success: true });
  } catch (e) {
    console.error('envio falhou', e.message);
    return res.status(502).json({ success: false, message: 'Falha no envio' });
  }
};
