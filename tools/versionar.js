// Atualiza o ?v= dos scripts no index.html com um resumo (hash) do conteúdo de cada ficheiro.
// Correr antes de publicar sempre que app.js ou assistente.js mudam:  node tools/versionar.js
// Assim os browsers podem guardar estes ficheiros em cache durante 1 ano (vercel.json)
// e descarregam a versão nova logo que o ficheiro muda.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const html = path.join(root, 'index.html');
let s = fs.readFileSync(html, 'utf8');
for (const f of ['app.js', 'assistente.js']) {
  const h = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 10);
  const re = new RegExp(`(src="/${f.replace('.', '\\.')}\\?v=)[^"]*"`);
  if (!re.test(s)) throw new Error('Não encontrei o script ' + f + ' no index.html');
  s = s.replace(re, `$1${h}"`);
  console.log(f, h);
}
fs.writeFileSync(html, s);
