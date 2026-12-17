// Função Vercel: recebe os pedidos do site e envia-os pelo Google Workspace da NOXX.
// Variáveis de ambiente (Vercel > Settings > Environment Variables):
//   SMTP_USER  conta Google que envia (ex.: financeiro@noxx.pt)
//   SMTP_PASS  palavra-passe de app dessa conta (16 letras, sem espaços)
//   MAIL_TO    destino dos pedidos (por omissão = SMTP_USER)
//   DUVIDAS_TO destino das perguntas do assistente (por omissão = oficial@noxx.pt)
const nodemailer = require('nodemailer');

const SITE = 'https://noxx-site.vercel.app';
const NAVY = '#16385F', BLUE = '#375F8D', OLIVE = '#869E4F', GREY = '#F3F5F8';
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (v, n) => String(v == null ? '' : v).slice(0, n).trim();
const okEmail = e => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e);

function shell(title, intro, rows, foot) {
  const tr = rows.map(([k, v], i) => `<tr><td style="padding:12px 16px;width:38%;font:600 13px Arial,sans-serif;color:${BLUE};vertical-align:top;background:${i % 2 ? '#fff' : GREY}">${esc(k)}</td><td style="padding:12px 16px;font:15px Arial,sans-serif;color:#1d2733;vertical-align:top;background:${i % 2 ? '#fff' : GREY};white-space:pre-wrap">${esc(v)}</td></tr>`).join('');
  return `<!doctype html><html lang="pt-PT"><body style="margin:0;background:#e9edf2;padding:24px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff">
<tr><td style="background:${NAVY};padding:26px 32px"><img src="${SITE}/img/email-logo.png" width="120" alt="NOXX · Accounting for Life" style="display:block;border:0"></td></tr>
<tr><td style="height:4px;background:${OLIVE};line-height:4px;font-size:0">&nbsp;</td></tr>
<tr><td style="padding:30px 32px 8px"><h1 style="margin:0 0 10px;font:700 22px Arial,sans-serif;color:${NAVY}">${esc(title)}</h1><p style="margin:0;font:15px/1.55 Arial,sans-serif;color:#4a5866">${intro}</p></td></tr>
<tr><td style="padding:18px 32px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #dde3ea">${tr}</table></td></tr>
<tr><td style="padding:18px 32px 30px;font:13px/1.5 Arial,sans-serif;color:#6b7785">${foot}</td></tr>
<tr><td style="background:${NAVY};padding:18px 32px;font:12px/1.6 Arial,sans-serif;color:#c9d4e1">NOXX Accounting for Life &amp; Partners, Lda · Rua Castilho 13D, 3.º B, 1250-066 Lisboa<br>+351 213 536 538 · oficial@noxx.pt</td></tr>
</table></td></tr></table></body></html>`;
}

// Candidaturas: o CV segue em anexo para quem recruta (CV_TO, por omissão beatrizsilva@noxx.pt).
// Limite do Vercel: pedido até 4,5 MB, por isso o site só aceita CVs até 3 MB (≈4 MB em base64).
const CV_MAX = 3 * 1024 * 1024;
const CV_TIPOS = { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
async function enviarCV(d, user, pass, res) {
  const email = clip(d['E-mail'], 200), nome = clip(d.Nome, 120);
  if (!nome || !okEmail(email)) return res.status(400).json({ success: false, message: 'Nome ou e-mail inválido' });
  const cv = d.cv || {};
  const fname = clip(cv.name, 150).replace(/[\\/\r\n"]/g, '_');
  const ext = (fname.match(/\.([a-z]+)$/i) || [])[1];
  const tipo = ext && CV_TIPOS[ext.toLowerCase()];
  if (!tipo || typeof cv.data !== 'string') return res.status(400).json({ success: false, message: 'Anexe o CV em PDF ou Word' });
  const buf = Buffer.from(cv.data, 'base64');
  if (!buf.length || buf.length > CV_MAX) return res.status(400).json({ success: false, message: 'O CV tem de ter até 3 MB' });
  const g = k => clip(d[k], 4000);
  const funcao = g('Função') || 'Técnico/a de Contabilidade';
  const to = process.env.CV_TO || 'beatrizsilva@noxx.pt';
  const tx = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 20000 });
  const P = ['Olá,', `O meu nome é ${esc(nome)} e gostaria de me candidatar à vaga de <b>${esc(funcao)}</b>. Envio o meu CV em anexo.`];
  if (g('Mensagem')) P.push(esc(g('Mensagem')).replace(/\n/g, '<br>'));
  P.push(`Com os melhores cumprimentos,<br>${esc(nome)}`);
  const dados = [['E-mail', email]]; if (g('Telefone')) dados.push(['Telefone', g('Telefone')]); dados.push(['CV', fname]);
  const meta = `Candidatura enviada pelo site · ${g('Recebido em')} · consentimento RGPD aceite`;
  const html = `<div style="font:15px/1.6 Arial,sans-serif;color:#202124;max-width:620px">
${P.map(t => `<p style="margin:0 0 14px">${t}</p>`).join('\n')}
<table cellpadding="0" cellspacing="0" style="margin:22px 0 0;border-left:3px solid #869E4F;font:14px/1.5 Arial,sans-serif">${dados.map(([k, v]) => `<tr><td style="padding:3px 14px 3px 12px;color:#6b7785;white-space:nowrap">${esc(k)}</td><td style="padding:3px 0;color:#202124">${esc(v)}</td></tr>`).join('')}</table>
<p style="margin:26px 0 0;font:12px Arial,sans-serif;color:#9aa0a6">${esc(meta)}</p></div>`;
  const text = P.map(t => t.replace(/<br>/g, '\n').replace(/<\/?b>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")).join('\n\n')
    + '\n\n' + dados.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\n' + meta;
  try {
    const pInterno = tx.sendMail({
      from: { name: nome, address: user }, sender: user, to, replyTo: { name: nome, address: email },
      subject: `Candidatura · ${funcao} · ${nome}`, text, html,
      attachments: [{ filename: fname, content: buf, contentType: tipo }]
    });
    const en = d['Idioma do site'] === 'Inglês', primeiro = nome.split(/\s+/)[0];
    const pConf = tx.sendMail({
      from: { name: 'NOXX Accounting for Life', address: user }, to: { name: nome, address: email }, replyTo: to,
      subject: en ? 'We received your application · NOXX' : 'Recebemos a sua candidatura · NOXX',
      html: shell(en ? `Thank you, ${primeiro}` : `Obrigado, ${primeiro}`,
        en ? 'We received your application and CV. Our team will review it and get in touch if your profile matches what we are looking for.'
           : 'Recebemos a sua candidatura e o seu CV. A nossa equipa vai analisá-los e entrará em contacto se o seu perfil corresponder ao que procuramos.',
        [[en ? 'Position' : 'Função', funcao], [en ? 'Name' : 'Nome', nome], ['E-mail', email], ['CV', fname]],
        en ? 'Your data is used only for this recruitment process and deleted when it ends (12 months at most).' : 'Os seus dados são usados apenas neste processo de recrutamento e apagados quando este termina (no máximo 12 meses).')
    });
    const [ri, rc] = await Promise.allSettled([pInterno, pConf]);
    if (rc.status === 'rejected') console.warn('confirmação CV falhou', rc.reason && rc.reason.message);
    if (ri.status === 'rejected') throw ri.reason;
    return res.status(200).json({ success: true });
  } catch (e) {
    console.error('envio CV falhou', e.message);
    return res.status(502).json({ success: false, message: 'Falha no envio' });
  }
}

// Perguntas deixadas no assistente do site: seguem para o contacto geral (DUVIDAS_TO, por omissão oficial@noxx.pt).
async function enviarDuvida(d, user, pass, res) {
  const email = clip(d['E-mail'], 200), nome = clip(d.Nome, 120), msg = clip(d.Mensagem, 3000);
  if (!nome || !okEmail(email) || !msg) return res.status(400).json({ success: false, message: 'Dados em falta' });
  const to = process.env.DUVIDAS_TO || 'oficial@noxx.pt';
  const en = d['Idioma do site'] === 'Inglês', primeiro = nome.split(/\s+/)[0];
  const tx = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000 });
  const hora = +new Intl.DateTimeFormat('pt-PT', { hour: 'numeric', hour12: false, timeZone: 'Europe/Lisbon' }).format(new Date());
  const P = [hora < 13 ? 'Bom dia,' : hora < 20 ? 'Boa tarde,' : 'Boa noite,', esc(msg).replace(/\n/g, '<br>'), `Com os melhores cumprimentos,<br>${esc(nome)}`];
  const meta = `Pergunta deixada no assistente do site · ${clip(d['Recebido em'], 40)} · ${en ? 'site em inglês' : 'site em português'} · consentimento RGPD aceite`;
  const html = `<div style="font:15px/1.6 Arial,sans-serif;color:#202124;max-width:620px">
${P.map(t => `<p style="margin:0 0 14px">${t}</p>`).join('\n')}
<table cellpadding="0" cellspacing="0" style="margin:22px 0 0;border-left:3px solid #869E4F;font:14px/1.5 Arial,sans-serif"><tr><td style="padding:3px 14px 3px 12px;color:#6b7785">E-mail</td><td style="padding:3px 0;color:#202124">${esc(email)}</td></tr></table>
<p style="margin:26px 0 0;font:12px Arial,sans-serif;color:#9aa0a6">${esc(meta)}</p></div>`;
  const text = `${P.map(t => t.replace(/<br>/g, '\n').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")).join('\n\n')}\n\nE-mail: ${email}\n\n${meta}`;
  const assunto = msg.replace(/\s+/g, ' ').slice(0, 60) + (msg.length > 60 ? '…' : '');
  try {
    const pInterno = tx.sendMail({ from: { name: nome, address: user }, sender: user, to, replyTo: { name: nome, address: email }, subject: `Pergunta do site · ${assunto}`, text, html });
    const pConf = tx.sendMail({
      from: { name: 'NOXX Accounting for Life', address: user }, to: { name: nome, address: email }, replyTo: to,
      subject: en ? 'We received your question · NOXX' : 'Recebemos a sua pergunta · NOXX',
      html: shell(en ? `Thank you, ${primeiro}` : `Obrigado, ${primeiro}`,
        en ? 'We received your question and our team will reply on business days (Mon–Fri, 9:00–18:00).' : 'Recebemos a sua pergunta e a nossa equipa responde em dias úteis (segunda a sexta, 9h–18h).',
        [[en ? 'Your question' : 'A sua pergunta', msg]],
        en ? 'If you need to add anything, simply reply to this e-mail.' : 'Se precisar de acrescentar alguma coisa, basta responder a este e-mail.')
    });
    const [ri, rc] = await Promise.allSettled([pInterno, pConf]);
    if (rc.status === 'rejected') console.warn('confirmação da pergunta falhou', rc.reason && rc.reason.message);
    if (ri.status === 'rejected') throw ri.reason;
    return res.status(200).json({ success: true });
  } catch (e) {
    console.error('envio da pergunta falhou', e.message);
    return res.status(502).json({ success: false, message: 'Falha no envio' });
  }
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
  if (d.tipo === 'cv') return enviarCV(d, user, pass, res);
  if (d.tipo === 'duvida') return enviarDuvida(d, user, pass, res);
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
    const P = [];
    const hora = +new Intl.DateTimeFormat('pt-PT', { hour: 'numeric', hour12: false, timeZone: 'Europe/Lisbon' }).format(new Date());
    P.push(hora < 13 ? 'Bom dia,' : hora < 20 ? 'Boa tarde,' : 'Boa noite,');
    P.push(`O meu nome é ${esc(nome)}${has('Empresa') ? ', da ' + esc(g('Empresa')) : ''}, e gostaria de pedir uma proposta para <b>${esc(servico || 'serviços de contabilidade')}</b>.`);
    if (has('Mensagem')) P.push(esc(g('Mensagem')).replace(/\n/g, '<br>'));
    P.push('Fico a aguardar o vosso contacto.');
    P.push(`Com os melhores cumprimentos,<br>${esc(nome)}`);
    const dados = [['Telefone', 'Telefone'], ['Empresa', 'Empresa'], ['NIF / NIPC', 'NIF / NIPC'], ['Perfil', 'Perfil'], ['Trabalhadores', 'N.º de trabalhadores'], ['Documentos/mês', 'Documentos por mês']]
      .filter(([, k]) => has(k)).map(([l, k]) => [l, g(k)]);
    dados.splice(has('Telefone') ? 1 : 0, 0, ['E-mail', email]);
    const meta = `Pedido enviado pelo site · Ref. ${g('Referência')} · ${g('Recebido em')}`;
    const html = `<div style="font:15px/1.6 Arial,sans-serif;color:#202124;max-width:620px">
${P.map(t => `<p style="margin:0 0 14px">${t}</p>`).join('\n')}
<table cellpadding="0" cellspacing="0" style="margin:22px 0 0;border-left:3px solid #869E4F;font:14px/1.5 Arial,sans-serif">${dados.map(([k, v]) => `<tr><td style="padding:3px 14px 3px 12px;color:#6b7785;white-space:nowrap">${esc(k)}</td><td style="padding:3px 0;color:#202124">${esc(v)}</td></tr>`).join('')}</table>
<p style="margin:26px 0 0;font:12px Arial,sans-serif;color:#9aa0a6">${esc(meta)}</p></div>`;
    const text = P.map(t => t.replace(/<br>/g, '\n').replace(/<\/?b>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")).join('\n\n')
      + '\n\n' + dados.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\n' + meta;
    const pInterno = tx.sendMail({
      from: { name: nome, address: user }, sender: user, to, replyTo: { name: nome, address: email },
      subject: `Pedido de proposta · ${servico || 'Contabilidade'}${has('Empresa') ? ' · ' + g('Empresa') : ''}`,
      text, html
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
