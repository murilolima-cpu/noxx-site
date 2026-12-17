/* Assistente NOXX: perguntas e respostas a partir do site, do Manual do Empresário 2027 e de fontes oficiais. Sem IA, sem cookies. */
(function(){
/* Base de conhecimento do assistente: só conteúdo do site e do Manual do Empresário 2027 da NOXX.
   Cada entrada: t = tema, q = pergunta [pt, en], a = resposta [pt, en], k = palavras-chave (sem acentos),
   s = fonte ('m' manual, 's' site), go = ligações [[pt, en, href]], fn = resposta calculada. */
const TOPICS=[
 ['prazos','Prazos fiscais','Tax deadlines'],
 ['irs','IRS e particulares','Personal income tax (IRS)'],
 ['arranque','Abrir empresa','Starting a company'],
 ['iva','IVA','VAT'],
 ['indep','Recibos verdes (independentes)','Freelancers (recibos verdes)'],
 ['despesas','Despesas e faturas','Expenses and invoices'],
 ['rh','Trabalhadores e salários','Employees and payroll'],
 ['noxx','Enviar documentos à NOXX','Sending documents to NOXX'],
 ['servicos','Serviços e propostas','Services and proposals'],
 ['contactos','Contactos e horário','Contacts and hours']
];
const KB=[
 /* prazos */
 {t:'prazos',fn:'next',q:['Quais são os próximos prazos?','What are the next deadlines?'],k:'proximos prazos datas calendario agenda obrigacoes fiscais este mes next deadlines dates calendar due this month quando'},
 {t:'prazos',s:'m',q:['Quando se entrega e paga o IVA?','When is VAT filed and paid?'],
  a:['<p><b>IVA mensal:</b> a declaração entrega-se até cerca do dia 20 do segundo mês seguinte e o pagamento até dia 25. Por exemplo, o IVA de janeiro de 2027 declara-se até 22 de março e paga-se até 25 de março.</p><p><b>IVA trimestral</b> (calendário 2027):</p><ul><li>4.º trimestre de 2026: declaração até 22 fev., pagamento até 25 fev.</li><li>1.º trimestre: até 20 mai. e 25 mai.</li><li>2.º trimestre: até 20 set. e 27 set.</li><li>3.º trimestre: até 22 nov. e 25 nov.</li></ul>',
     '<p><b>Monthly VAT:</b> the return is due around the 20th of the second following month and payment by the 25th. For example, January 2027 VAT is filed by 22 March and paid by 25 March.</p><p><b>Quarterly VAT</b> (2027 calendar):</p><ul><li>Q4 2026: return by 22 Feb, payment by 25 Feb</li><li>Q1: by 20 May and 25 May</li><li>Q2: by 20 Sep and 27 Sep</li><li>Q3: by 22 Nov and 25 Nov</li></ul>'],
  k:'iva vat declaracao periodica pagamento mensal trimestral prazo quando pagar entregar return payment quarterly monthly'},
 {t:'prazos',s:'m',q:['Quais são os prazos do IRC?','What are the corporate tax (IRC) deadlines?'],
  a:['<ul><li><b>Modelo 22 (IRC):</b> até 31 de maio de 2027</li><li><b>IES:</b> até 15 de julho</li><li><b>Pagamentos por conta:</b> 31 de julho, 30 de setembro e 15 de dezembro</li><li><b>Aprovação de contas:</b> até 31 de março</li></ul>',
     '<ul><li><b>Modelo 22 (IRC return):</b> by 31 May 2027</li><li><b>IES:</b> by 15 July</li><li><b>Payments on account:</b> 31 July, 30 September and 15 December</li><li><b>Approval of accounts:</b> by 31 March</li></ul>'],
  k:'irc modelo 22 ies pagamento por conta empresa imposto sobre o rendimento coletivo aprovacao contas corporate tax payment on account approval accounts'},
 {t:'prazos',s:'m',q:['Quais são os prazos da Segurança Social?','What are the Social Security deadlines?'],
  a:['<ul><li><b>Empresas:</b> pagamento das contribuições até dia 25 (ou próximo dia útil) do mês seguinte.</li><li><b>Trabalhadores independentes:</b> pagamento até dia 20 (ou próximo dia útil) do mês seguinte.</li><li><b>Declaração trimestral (independentes):</b> 31 de janeiro, 30 de abril, 31 de julho e 31 de outubro.</li><li><b>Opção pela declaração trimestral ou anual:</b> até 30 de novembro.</li></ul>',
     '<ul><li><b>Companies:</b> contributions paid by the 25th (or next business day) of the following month.</li><li><b>Self-employed:</b> payment by the 20th (or next business day) of the following month.</li><li><b>Quarterly return (self-employed):</b> 31 January, 30 April, 31 July and 31 October.</li><li><b>Choosing a quarterly or annual return:</b> by 30 November.</li></ul>'],
  k:'seguranca social contribuicoes declaracao trimestral independentes pagamento social security contributions quarterly return self employed ss'},
 {t:'prazos',s:'m',q:['Quando se paga o IMI e o IUC?','When are IMI and IUC paid?'],
  a:['<ul><li><b>IMI:</b> 1.ª prestação até 31 de maio, 2.ª até 31 de agosto, 3.ª até 30 de novembro de 2027.</li><li><b>AIMI:</b> até 30 de setembro.</li><li><b>IUC:</b> 1.ª prestação (valores acima de 500 €) até 31 de julho; valores até 500 € ou 2.ª prestação até 31 de outubro.</li></ul>',
     '<ul><li><b>IMI (property tax):</b> 1st instalment by 31 May, 2nd by 31 August, 3rd by 30 November 2027.</li><li><b>AIMI:</b> by 30 September.</li><li><b>IUC (vehicle tax):</b> 1st instalment (above 500€) by 31 July; up to 500€ or 2nd instalment by 31 October.</li></ul>'],
  k:'imi aimi iuc imposto municipal imoveis casa carro viatura unico circulacao prestacao property vehicle car tax instalment'},
 {t:'prazos',fn:'agenda',q:['Ver a agenda fiscal completa','See the full tax calendar'],k:'agenda calendario completo full calendar ano year 2027'},

 /* IRS */
 {t:'irs',s:'m',q:['Quando tenho de entregar o IRS?','When do I have to file my IRS?'],
  a:['<p>O IRS dos rendimentos de 2026 entrega-se de <b>1 de abril a 30 de junho de 2027</b>.</p><p>Antes disso, até <b>28 de fevereiro</b>, valide as faturas no e-Fatura e confirme o agregado familiar no Portal das Finanças.</p>',
     '<p>The IRS return for 2026 income is filed from <b>1 April to 30 June 2027</b>.</p><p>Before that, by <b>28 February</b>, check your invoices on e-Fatura and confirm your household details on the Tax Portal.</p>'],
  k:'irs entregar entrega declaracao prazo quando abril junho imposto rendimento singular file return deadline when personal income tax'},
 {t:'irs',s:'m',q:['O que tenho de fazer no e-Fatura até fevereiro?','What do I need to do on e-Fatura by February?'],
  a:['<p>Até <b>28 de fevereiro de 2027</b>, confirme no e-Fatura as faturas que contam para as deduções do IRS e comunique o agregado familiar no Portal das Finanças.</p>',
     '<p>By <b>28 February 2027</b>, confirm on e-Fatura the invoices that count for IRS deductions and report your household details on the Tax Portal.</p>'],
  go:[['Abrir o e-Fatura','Open e-Fatura','https://faturas.portaldasfinancas.gov.pt']],
  k:'efatura e-fatura faturas validar validacao deducoes agregado familiar fevereiro invoices deductions household february'},
 {t:'irs',s:'s',q:['A NOXX trata do IRS de particulares?','Does NOXX handle personal IRS?'],
  a:['<p>Sim. Preparamos e entregamos o IRS de residentes e não residentes, incluindo rendimentos prediais e de capitais, validamos as faturas no e-Fatura e respondemos a notificações da Autoridade Tributária.</p>',
     '<p>Yes. We prepare and file IRS for residents and non-residents, including rental and capital income, check invoices on e-Fatura and reply to tax authority notices.</p>'],
  go:[['Pedir proposta','Request a proposal','#contactos']],
  k:'irs particulares tratam fazem entregar declaracao nao residentes rendas notificacao at personal return non resident rental notice do you'},
 {t:'irs',s:'m',q:['Quais são as datas dos pagamentos por conta (ENI)?','When are the payments on account (sole traders)?'],
  a:['<p>Para empresários em nome individual, os pagamentos por conta do IRS em 2027 são a <b>20 de julho</b>, <b>20 de setembro</b> e <b>20 de dezembro</b>.</p>',
     '<p>For sole traders, the IRS payments on account in 2027 are due on <b>20 July</b>, <b>20 September</b> and <b>20 December</b>.</p>'],
  k:'pagamento por conta eni empresario nome individual irs independente payment on account sole trader'},

 /* arranque */
 {t:'arranque',s:'m',q:['Que documentos preciso para começar com a NOXX?','What documents do I need to start with NOXX?'],
  a:['<p>Para arrancar com a sua empresa, precisamos de:</p><ul><li>Pacto social</li><li>Certidão permanente</li><li>RCBE</li><li>Comprovativo do IBAN</li><li>Data prevista de início de atividade</li><li>Volume de negócios estimado</li><li>Confirmação se o sócio-gerente vai receber ordenado pela empresa</li></ul>',
     '<p>To get your company started, we need:</p><ul><li>Articles of association</li><li>Permanent commercial certificate</li><li>RCBE (beneficial owners register)</li><li>Proof of IBAN</li><li>Expected start date of activity</li><li>Estimated turnover</li><li>Confirmation of whether the managing partner will be paid a salary by the company</li></ul>'],
  k:'documentos comecar arranque nova empresa constituicao pacto social certidao permanente rcbe iban precisos necessarios start documents need new company incorporation'},
 {t:'arranque',s:'m',q:['Que prazos tenho depois de constituir a empresa?','What deadlines apply after incorporation?'],
  a:['<ul><li><b>Conta bancária:</b> tem de ser aberta até 5 dias após a constituição, num banco registado no Banco de Portugal (os impostos portugueses não se pagam com uma conta estrangeira). Leve ao banco o RCBE e a certidão permanente.</li><li><b>Declaração de início de atividade:</b> até 15 dias após a constituição.</li></ul>',
     '<ul><li><b>Bank account:</b> must be opened within 5 days of incorporation, with a bank registered with Banco de Portugal (Portuguese taxes cannot be paid from a foreign account). Take the RCBE and the permanent certificate to the bank.</li><li><b>Declaration of start of activity:</b> within 15 days of incorporation.</li></ul>'],
  k:'conta bancaria banco inicio atividade abrir prazo dias constituicao estrangeira bank account start activity days incorporation foreign'},
 {t:'iva',s:'m',q:['Mensal ou trimestral: qual é o meu regime de IVA?','Monthly or quarterly: which VAT regime applies?'],
  a:['<p><b>Mensal</b> se o volume de negócios esperado for igual ou superior a 650.000,00 €, ou por opção; <b>trimestral</b> se for inferior a 650.000,00 €.</p><p>Para saber o que se aplica ao seu caso, fale com a equipa.</p>',
     '<p><b>Monthly</b> if expected turnover is €650,000.00 or more, or by choice; <b>quarterly</b> if it is below €650,000.00.</p><p>To find out what applies to you, talk to the team.</p>'],
  k:'regime iva mensal trimestral volume negocios 650 vat regime monthly quarterly turnover'},
 {t:'arranque',s:'m',q:['O que faço às senhas das Finanças e da Segurança Social?','What do I do with the tax and Social Security passwords?'],
  a:['<p>A senha da Autoridade Tributária e o código da Segurança Social chegam por carta à sede da empresa. Assim que chegarem, envie-os à equipa responsável na NOXX. Sempre que mudarem, avise-nos.</p>',
     '<p>The Tax Authority password and the Social Security code are sent by post to the company\'s registered office. As soon as they arrive, send them to your NOXX team, and let us know whenever they change.</p>'],
  k:'senha senhas codigo financas at seguranca social carta acesso password code access letter'},
 {t:'arranque',s:'m',q:['Que programa de faturação posso usar?','Which invoicing software can I use?'],
  a:['<p>O programa de faturação tem de ser certificado pela Autoridade Tributária. Antes de faturar, é preciso criar e comunicar as séries. A NOXX pode dar apoio neste processo.</p>',
     '<p>Your invoicing software must be certified by the Tax Authority, and the invoice series must be created and reported before you start invoicing. NOXX can help with this.</p>'],
  k:'programa faturacao software certificado series faturar invoicing software certified series'},
 {t:'arranque',s:'m',q:['O que preciso para abrir um estabelecimento?','What do I need to open premises?'],
  a:['<p>Checklist de abertura:</p><ul><li>CAE e objeto social adequados</li><li>Utilização autorizada do imóvel</li><li>Licenciamento ou comunicação prévia (confirme na câmara municipal e nas entidades do setor)</li><li>Livro de Reclamações físico e eletrónico</li><li>Horário de funcionamento</li><li>Programa de faturação certificado</li><li>Mapa de horário de trabalho e mapa de férias</li><li>Higiene e segurança no trabalho, seguros e o Centro de Arbitragem de Consumo (RAL) da sua atividade</li></ul><p>Comunique à NOXX a data de abertura, o contrato de arrendamento, o programa de faturação e as contratações.</p>',
     '<p>Opening checklist:</p><ul><li>Suitable CAE code and corporate purpose</li><li>Authorised use of the property</li><li>Licence or prior notice (check with the town council and sector bodies)</li><li>Paper and electronic Complaints Book</li><li>Opening hours</li><li>Certified invoicing software</li><li>Working hours schedule and holiday schedule</li><li>Health and safety at work, insurance and the consumer arbitration centre (RAL) for your activity</li></ul><p>Tell NOXX the opening date, lease agreement, invoicing software and any hiring.</p>'],
  k:'estabelecimento loja abrir espaco licenca licenciamento livro reclamacoes cae horario premises shop open licence complaints book'},

 /* iva (fontes oficiais: Código do IVA, Portal das Finanças) */
 {t:'iva',q:['Quais são as taxas de IVA?','What are the VAT rates?'],
  a:['<p>No continente, o IVA tem três taxas:</p><ul><li><b>6%</b> (taxa reduzida)</li><li><b>13%</b> (taxa intermédia)</li><li><b>23%</b> (taxa normal, aplicada a tudo o que não está nas listas das taxas reduzida e intermédia)</li></ul><p>A Madeira e os Açores têm taxas próprias, mais baixas. Para saber que taxa se aplica ao seu produto ou serviço, fale com a equipa.</p>',
     '<p>On the mainland, VAT has three rates:</p><ul><li><b>6%</b> (reduced rate)</li><li><b>13%</b> (intermediate rate)</li><li><b>23%</b> (standard rate, for everything not on the reduced or intermediate lists)</li></ul><p>Madeira and the Azores have their own, lower rates. To find out which rate applies to your product or service, talk to the team.</p>'],
  k:'taxa taxas iva 23 13 6 normal intermedia reduzida percentagem continente madeira acores vat rate rates standard reduced'},
 {t:'iva',q:['Posso ficar isento de IVA?','Can I be exempt from VAT?'],
  a:['<p>Existe um regime especial de isenção (artigo 53.º do Código do IVA) para quem, no ano civil anterior, não ultrapassou <b>15.000 €</b> de volume de negócios em Portugal e não faz exportações nem atividades relacionadas.</p><p>Quem começa atividade declara o volume de negócios previsto para esse ano. Para confirmar se o regime se aplica ao seu caso, fale com a equipa.</p>',
     '<p>There is a special exemption regime (article 53 of the VAT Code) for those whose turnover in Portugal did not exceed <b>€15,000</b> in the previous calendar year and who do not export or carry out related activities.</p><p>If you are starting out, you declare the turnover you expect for that year. To confirm whether the regime applies to you, talk to the team.</p>'],
  k:'isento isencao iva artigo 53 15000 15 mil limite regime especial pequeno exempt exemption vat threshold small'},

 /* independentes (fontes oficiais: Segurança Social, Código do IRS) */
 {t:'indep',q:['Quanto desconto para a Segurança Social a recibos verdes?','How much Social Security do freelancers pay?'],
  a:['<ul><li><b>Taxa:</b> 21,4% (25,2% para empresários em nome individual e cônjuges).</li><li><b>Base:</b> 70% do valor dos serviços prestados ou 20% das vendas de bens, declarados de três em três meses.</li><li><b>Contribuição mínima:</b> 20 € por mês, quando não há rendimentos ou o valor calculado é inferior.</li><li><b>Início de atividade:</b> só começa a pagar no 12.º mês após o início de atividade.</li></ul><p>A declaração trimestral entrega-se até ao fim de janeiro, abril, julho e outubro.</p>',
     '<ul><li><b>Rate:</b> 21.4% (25.2% for sole traders and their spouses).</li><li><b>Base:</b> 70% of services provided or 20% of sales of goods, declared every three months.</li><li><b>Minimum contribution:</b> €20 per month, when there is no income or the amount due is lower.</li><li><b>Starting out:</b> you only start paying in the 12th month after starting your activity.</li></ul><p>The quarterly return is due by the end of January, April, July and October.</p>'],
  k:'seguranca social recibos verdes independente quanto desconto contribuicao taxa 21 4 70 rendimento relevante primeiro ano isencao 12 meses minimo freelancer social security contribution rate first year'},
 {t:'indep',q:['Qual é a retenção na fonte nos recibos verdes?','What is the withholding tax on recibos verdes?'],
  a:['<p>Desde 2025, a taxa de retenção na fonte de IRS para as atividades profissionais a recibos verdes é de <b>23%</b> (antes era 25%). Pode optar por reter 25%.</p><p>Há situações em que não é obrigatório reter, por exemplo quando o cliente é um particular. Para saber o que se aplica a si, fale com a equipa.</p>',
     '<p>Since 2025, the IRS withholding rate for professional activities on recibos verdes is <b>23%</b> (previously 25%). You can choose to withhold 25%.</p><p>In some cases withholding is not required, for example when the client is a private individual. To find out what applies to you, talk to the team.</p>'],
  k:'retencao fonte recibos verdes 23 25 irs categoria b independente withholding tax freelancer'},

 /* despesas */
 {t:'despesas',s:'m',q:['Que faturas são aceites como gasto da empresa?','Which invoices are accepted as company expenses?'],
  a:['<p><b>Aceite:</b> fatura com nome, morada e NIF da empresa, NIF do fornecedor, número e ATCUD, data, descrição, taxa e valor do IVA.</p><p><b>Não aceite:</b> faturas sem NIF ou com «Consumidor final», com o NIF pessoal do sócio, talões, recibos de multibanco, faturas pró-forma e orçamentos.</p><p><b>Dica NOXX:</b> peça a fatura com o NIF da empresa e confirme que está bem emitida antes de pagar.</p>',
     '<p><b>Accepted:</b> invoice with the company\'s name, address and NIF, the supplier\'s NIF, number and ATCUD, date, description, VAT rate and amount.</p><p><b>Not accepted:</b> invoices without a NIF or marked «Consumidor final», with the partner\'s personal NIF, till receipts, card receipts, pro-forma invoices and quotes.</p><p><b>NOXX tip:</b> ask for the invoice with the company\'s NIF and check it is correctly issued before paying.</p>'],
  k:'fatura faturas despesa despesas gasto gastos aceite aceites nif consumidor final talao recibo multibanco proforma orcamento atcud invoice expense accepted receipt'},
 {t:'despesas',s:'m',q:['E as faturas estrangeiras?','What about foreign invoices?'],
  a:['<p>Quando não é possível colocar o NIF, a fatura tem de estar em nome da empresa; se estiver em nome dos sócios, não é aceite como gasto. Aplica-se a fornecedores da UE, de fora da UE e a plataformas online estrangeiras.</p><p>Se a empresa e o fornecedor da UE estiverem ambos registados no VIES, a fatura deve ser emitida com autoliquidação.</p>',
     '<p>When the NIF cannot be added, the invoice must be in the company\'s name; if it is in the partners\' name, it is not accepted as a cost. This applies to EU and non-EU suppliers and foreign online platforms.</p><p>If both the company and the EU supplier are registered in VIES, the invoice must be issued under the reverse charge regime.</p>'],
  k:'estrangeira estrangeiro fornecedor ue europeu vies autoliquidacao plataforma online amazon google foreign supplier eu reverse charge platform abroad'},
 {t:'despesas',s:'m',q:['Quais são os limites de pagamentos em dinheiro?','What are the cash payment limits?'],
  a:['<ul><li>Pagar faturas: até 1.000 €</li><li>Receber: até 3.000 €</li><li>Receber de particulares não residentes: até 10.000 €</li><li>Pagar impostos: até 500 €</li></ul><p>Não é permitido dividir pagamentos ou recebimentos para contornar estes limites.</p>',
     '<ul><li>Paying invoices: up to 1,000€</li><li>Receiving: up to 3,000€</li><li>Receiving from non-resident individuals: up to 10,000€</li><li>Paying taxes: up to 500€</li></ul><p>Splitting payments or receipts to get around these limits is not allowed.</p>'],
  k:'numerario dinheiro limite limites cash pagar receber pagamento cash limit payment'},

 /* rh */
 {t:'rh',s:'m',q:['Quais são os valores de 2027 (salário mínimo, subsídio de refeição…)?','What are the 2027 figures (minimum wage, meal allowance…)?'],
  a:['<ul><li>Salário mínimo: 970,00 €</li><li>IAS: 555,39 €</li><li>Subsídio de refeição: 10,97 €/dia em cartão, 6,45 €/dia em dinheiro</li><li>Quilómetros em viatura própria: 0,40 €/km</li><li>Ajudas de custo por dia: gerentes 72,65 € (Portugal) e 167,07 € (estrangeiro); trabalhadores 65,89 € e 148,91 €</li></ul>',
     '<ul><li>Minimum wage: 970.00€</li><li>IAS: 555.39€</li><li>Meal allowance: 10.97€/day on a card, 6.45€/day in cash</li><li>Own vehicle: 0.40€/km</li><li>Daily allowances: managers 72.65€ (Portugal) and 167.07€ (abroad); employees 65.89€ and 148.91€</li></ul>'],
  k:'salario minimo ias subsidio refeicao cartao km quilometros ajudas custo valores 2027 minimum wage meal allowance per diem mileage figures'},
 {t:'rh',s:'m',q:['Como contrato um trabalhador?','How do I hire an employee?'],
  a:['<ol><li><b>Contrato</b> com NIF, NISS, data de nascimento, IBAN, salário e funções do colaborador.</li><li><b>Envie à NOXX</b> a ficha de admissão NOXX, o contrato assinado, o documento de identificação e o seguro de acidentes de trabalho.</li></ol><p><b>Prazo:</b> a admissão tem de ser comunicada à Segurança Social até ao início do contrato. Envie-nos os documentos o quanto antes.</p>',
     '<ol><li><b>Contract</b> with the employee\'s NIF, NISS, date of birth, IBAN, salary and duties.</li><li><b>Send to NOXX</b> the NOXX admission form, the signed contract, the ID document and workplace accident insurance.</li></ol><p><b>Deadline:</b> the hiring must be reported to Social Security before the contract starts. Send us the documents as early as possible.</p>'],
  k:'contratar contratacao trabalhador colaborador funcionario admissao contrato novo hire employee hiring new staff contract'},
 {t:'rh',s:'m',q:['Que obrigações tenho com os trabalhadores?','What are my obligations to employees?'],
  a:['<ul><li>Salário pago todos os meses</li><li>Subsídio de férias: um salário por ano</li><li>Subsídio de Natal: um salário por ano, pago até 15 de dezembro</li><li>22 dias úteis de férias por cada ano de trabalho</li><li>40 horas de formação por ano</li><li>Subsídio de refeição, se previsto no contrato ou na convenção coletiva</li></ul>',
     '<ul><li>Salary paid every month</li><li>Holiday allowance: one salary per year</li><li>Christmas allowance: one salary per year, paid by 15 December</li><li>22 working days of holiday per year worked</li><li>40 hours of training per year</li><li>Meal allowance, if set out in the contract or collective agreement</li></ul>'],
  k:'obrigacoes ferias subsidio natal formacao horas dias trabalhador obligations holiday christmas allowance training employee'},
 {t:'rh',s:'m',q:['O que acontece quando um contrato termina?','What happens when a contract ends?'],
  a:['<ul><li><b>Aviso prévio:</b> colaborador e empresa têm de o cumprir; se não for cumprido, é descontado ao colaborador ou pago pela empresa.</li><li><b>Indemnização:</b> se o colaborador sai, não há; se é a empresa a terminar, pode haver, conforme o motivo e o contrato.</li><li><b>Fecho de contas:</b> subsídios de férias e de Natal, horas de formação, férias não gozadas e indemnização, se aplicável.</li></ul><p>Cada caso é diferente: fale com a equipa antes de avançar.</p>',
     '<ul><li><b>Notice period:</b> both must respect it; if not, it is deducted from the employee or paid by the company.</li><li><b>Compensation:</b> none if the employee leaves; if the company ends it, there may be, depending on the reason and the contract.</li><li><b>Final settlement:</b> holiday and Christmas allowances, training hours, untaken holiday and compensation, if applicable.</li></ul><p>Every case is different: talk to the team before going ahead.</p>'],
  k:'despedimento despedir saida termina fim contrato aviso previo indemnizacao rescisao demissao dismissal end contract notice compensation leave resign'},
 {t:'rh',s:'m',q:['Que informação dos salários tenho de enviar?','What payroll information do I need to send?'],
  a:['<p>Até <b>dia 25</b> de cada mês, envie à NOXX as faltas, férias, horas extra, baixas, prémios e saídas do mês.</p>',
     '<p>By the <b>25th</b> of each month, send NOXX the month\'s absences, holidays, overtime, sick leave, bonuses and departures.</p>'],
  k:'salarios processamento faltas ferias horas extra baixas premios informacao mensal payroll absences overtime sick leave bonuses'},

 /* noxx */
 {t:'noxx',s:'m',q:['O que tenho de enviar à NOXX todos os meses?','What must I send NOXX every month?'],
  a:['<ul><li><b>Dia 5:</b> SAF-T das faturas do mês anterior, ou a comunicação de que não houve faturação.</li><li><b>Dia 10:</b> toda a documentação do mês anterior, incluindo os extratos bancários de todas as contas e cartões de crédito.</li><li><b>Dia 25:</b> informação dos salários (faltas, férias, horas extra, baixas, prémios e saídas).</li></ul>',
     '<ul><li><b>5th:</b> SAF-T invoice file for the previous month, or notice that there was no invoicing.</li><li><b>10th:</b> all documents for the previous month, including bank statements for every account and credit card.</li><li><b>25th:</b> payroll information (absences, holidays, overtime, sick leave, bonuses and departures).</li></ul>'],
  k:'enviar mensal todos meses saft documentos extratos bancarios cartoes dia 5 10 25 send monthly statements documents every month'},
 {t:'noxx',s:'s',q:['Como envio os meus documentos?','How do I send my documents?'],
  a:['<p>Pode enviar por e-mail para <a href="mailto:archive@noxx.pt">archive@noxx.pt</a> ou entregar no escritório, na Rua Castilho 13D, 3.º B, em Lisboa.</p>',
     '<p>By e-mail to <a href="mailto:archive@noxx.pt">archive@noxx.pt</a> or in person at our office, Rua Castilho 13D, 3.º B, Lisbon.</p>'],
  k:'enviar entregar documentos email arquivo archive onde como send documents where how deliver'},
 {t:'noxx',s:'m',q:['O que devo comunicar à NOXX?','What should I tell NOXX about?'],
  a:['<p>Conte-nos sempre que algo mude na empresa: sócios, gerência, morada, contas bancárias, viaturas ou imóveis. Avise-nos também quando mudarem as senhas da Autoridade Tributária ou da Segurança Social.</p><p>Depois de lançarmos a contabilidade, podemos precisar da sua ajuda para esclarecer alguns movimentos.</p>',
     '<p>Tell us whenever something changes in the company: partners, management, address, bank accounts, vehicles or property. Also let us know when the Tax Authority or Social Security passwords change.</p><p>Once the accounts are entered, we may need your help to clarify some transactions.</p>'],
  k:'comunicar alteracoes mudanca socios gerencia morada contas viatura imovel avisar changes tell partners address vehicle property'},
 {t:'noxx',s:'m',q:['Vou investir, comprar uma viatura ou distribuir dividendos. O que faço?','I\'m investing, buying a car or paying dividends. What should I do?'],
  a:['<p>Fale connosco <b>antes de decidir</b>: juntos encontramos a opção fiscalmente mais vantajosa para o seu caso. Este assistente não dá aconselhamento fiscal; a equipa analisa a sua situação.</p>',
     '<p>Talk to us <b>before you decide</b>: together we find the most tax-efficient option for your case. This assistant does not give tax advice; the team will look at your situation.</p>'],
  handoff:1,k:'investir investimento comprar viatura carro dividendos premios decisao vale a pena invest buy car dividends bonus decision'},

 /* servicos */
 {t:'servicos',s:'s',q:['Que serviços a NOXX oferece?','What services does NOXX offer?'],
  a:['<ul><li>Contabilidade organizada</li><li>Fiscalidade (IVA, IRC, IES, planeamento fiscal)</li><li>IRS e particulares</li><li>Trabalhadores independentes</li><li>Processamento salarial</li><li>Consultoria e constituição de empresas</li></ul><p>Acompanhamos empresas, independentes, particulares e clientes internacionais.</p>',
     '<ul><li>Accounting</li><li>Tax (VAT, corporate tax, IES, tax planning)</li><li>Personal income tax (IRS)</li><li>Freelancers</li><li>Payroll</li><li>Consulting and company incorporation</li></ul><p>We work with companies, freelancers, individuals and international clients.</p>'],
  go:[['Ver serviços','See services','#servicos']],
  k:'servicos fazem oferecem contabilidade fiscalidade salarios consultoria constituicao independentes services offer accounting payroll consulting'},
 {t:'servicos',s:'s',q:['Quanto custa ter a NOXX como contabilista?','How much does NOXX cost?'],
  a:['<p>Cada proposta é feita à medida, conforme o perfil, o volume de documentos e os serviços de que precisa. Peça uma proposta sem compromisso.</p>',
     '<p>Every proposal is tailored to your profile, document volume and the services you need. Request a proposal with no obligation.</p>'],
  go:[['Pedir proposta','Request a proposal','#contactos']],
  k:'quanto custa preco precos valor avenca mensalidade orcamento proposta tabela how much cost price fee quote proposal'},
 {t:'servicos',s:'s',q:['Posso mudar de contabilista a meio do ano?','Can I switch accountants mid-year?'],
  a:['<p>Sim. Explicamos os passos e acompanhamos a passagem de pasta e os prazos em curso, para que nada fique para trás.</p>',
     '<p>Yes. We explain the steps and handle the handover and ongoing deadlines so nothing is missed.</p>'],
  k:'mudar trocar contabilista meio ano passagem pasta switch change accountant mid year'},
 {t:'servicos',s:'s',q:['Atendem em inglês? E clientes estrangeiros?','Do you work in English? And with foreign clients?'],
  a:['<p>Sim. Acompanhamos clientes de mais de 20 nacionalidades, em português e em inglês: início de atividade, constituição de sociedades, sistema fiscal português e IRS de residentes e não residentes.</p>',
     '<p>Yes. We support clients from more than 20 nationalities, in Portuguese and English: opening your activity, company incorporation, the Portuguese tax system and IRS for residents and non-residents.</p>'],
  go:[['Ver Internacional','See International','#internacional']],
  k:'ingles english estrangeiro estrangeiros internacional expat nao residente nacionalidades foreign international non resident nif'},

 /* contactos */
 {t:'contactos',s:'s',q:['Qual é o horário e onde ficam?','What are your hours and where are you?'],
  a:['<p>Segunda a sexta, <b>9h–13h e 14h–18h</b>.</p><p>Edifício Espaço Castilho, Rua Castilho 13D, 3.º B, 1250-066 Lisboa.</p>',
     '<p>Monday to Friday, <b>9:00–13:00 and 14:00–18:00</b>.</p><p>Edifício Espaço Castilho, Rua Castilho 13D, 3.º B, 1250-066 Lisbon.</p>'],
  k:'horario hora aberto abertos morada onde ficam escritorio localizacao endereco hours open address where office location'},
 {t:'contactos',s:'s',q:['Que e-mail devo usar?','Which e-mail should I use?'],
  a:['<ul><li>Contacto geral: <a href="mailto:oficial@noxx.pt">oficial@noxx.pt</a></li><li>Documentos: <a href="mailto:archive@noxx.pt">archive@noxx.pt</a></li><li>Propostas e faturação: <a href="mailto:financeiro@noxx.pt">financeiro@noxx.pt</a></li><li>Telefone: <a href="tel:+351213536538">+351 213 536 538</a></li></ul>',
     '<ul><li>General contact: <a href="mailto:oficial@noxx.pt">oficial@noxx.pt</a></li><li>Documents: <a href="mailto:archive@noxx.pt">archive@noxx.pt</a></li><li>Proposals and billing: <a href="mailto:financeiro@noxx.pt">financeiro@noxx.pt</a></li><li>Phone: <a href="tel:+351213536538">+351 213 536 538</a></li></ul>'],
  k:'email mail contacto contactar telefone numero ligar endereco e-mail phone call contact number'},
 {t:'contactos',s:'s',q:['Estão a recrutar?','Are you hiring?'],
  a:['<p>Pode enviar a sua candidatura com o CV na secção Carreiras do site.</p>','<p>You can send your application with your CV in the Careers section of the site.</p>'],
  go:[['Ir para Carreiras','Go to Careers','#carreiras']],
  k:'emprego trabalhar recrutamento recrutar vaga vagas carreira carreiras cv candidatura estagio job jobs hiring career apply internship'}
];

/* Calendário fiscal 2027 (Manual do Empresário 2027): [mês, dia, etiqueta, período] */
const CAL_L=[["SAF-T de faturação","SAF-T invoicing file","o"],["Validação DMR e DRI","DMR and DRI validation","s"],["Intrastat","Intrastat","o"],["Recapitulativas","EC sales lists","v"],["DMIS","DMIS","o"],["Declaração do IVA mensal","Monthly VAT return","v"],["Pagamento retenções","Withholding tax payment","i"],["Pagamento Seg. Social independente","Self-employed Social Security payment","s"],["BdP COPE","BdP COPE","o"],["Pagamento do IVA mensal","Monthly VAT payment","v"],["Pagamento Segurança Social","Social Security payment","s"],["Modelo 30","Modelo 30","i"],["Comunicação de inventários","Inventory report","o"],["Alteração do regime de IVA","Change of VAT regime","v"],["Declaração OSS","OSS return","v"],["Declaração trimestral Seg. Social","Quarterly Social Security return","s"],["Validação DMR","DMR validation","s"],["Validação DRI","DRI validation","s"],["Recapitulativa mensal","Monthly EC sales list","v"],["Declaração do IVA trimestral","Quarterly VAT return","v"],["Pagamento do IVA trimestral","Quarterly VAT payment","v"],["Modelo 10","Modelo 10","i"],["Modelo 44","Modelo 44","i"],["Validação das faturas do IRS","IRS invoice validation","i"],["Comunicação do agregado familiar","Household details update","i"],["Aprovação de contas","Approval of accounts","o"],["Alteração do regime de contabilidade","Change of accounting regime","o"],["Mapa de férias","Holiday schedule","s"],["Relatório Único (2026)","Relatório Único (2026)","s"],["IMI, 1.ª prestação","IMI, 1st instalment","o"],["Modelo 22 (IRC)","Modelo 22 (IRC return)","i"],["Entrega do IRS (rendimentos de 2026)","IRS return (2026 income)","i"],["IES","IES","i"],["1.º pagamento por conta IRS (ENI)","1st IRS payment on account (sole traders)","i"],["1.º pagamento por conta IRC","1st IRC payment on account","i"],["IUC – 1.ª prestação (acima de 500€)","IUC – 1st instalment (above 500€)","o"],["Certificado PME","SME certificate","o"],["IMI, 2.ª prestação","IMI, 2nd instalment","o"],["2.º pagamento por conta IRS (ENI)","2nd IRS payment on account (sole traders)","i"],["2.º pagamento por conta IRC","2nd IRC payment on account","i"],["AIMI","AIMI","o"],["IUC – até 500€ ou 2.ª prestação","IUC – up to 500€ or 2nd instalment","o"],["IMI, 3.ª prestação","IMI, 3rd instalment","o"],["Opção Seg. Social (trimestral ou anual)","Social Security option (quarterly or annual)","s"],["3.º pagamento por conta IRC","3rd IRC payment on account","i"],["Subsídio de Natal","Christmas allowance","s"],["3.º pagamento por conta IRS (ENI)","3rd IRS payment on account (sole traders)","i"],["Confirmação do RCBE","RCBE confirmation","o"]];
const CAL=[[1,7,0,"12/2026"],[1,11,1,"12/2026"],[1,15,2,"12/2026"],[1,20,3,"12/2026 e 12T/2026"],[1,20,4,"12/2026"],[1,20,5,"11/2026"],[1,20,6,"12/2026"],[1,20,7,"12/2026"],[1,22,8,"12/2026"],[1,25,9,"11/2026"],[1,25,10,"12/2026"],[1,31,11,"11/2026"],[1,31,12,""],[1,31,13,""],[1,31,14,"12T/2026"],[1,31,15,"12T/2026"],[2,8,0,"01/2027"],[2,10,16,"01/2027"],[2,15,2,"01/2027"],[2,19,8,"01/2027"],[2,22,17,"01/2027"],[2,22,18,"01/2027"],[2,22,4,"01/2027"],[2,22,5,"12/2026"],[2,22,19,"12T/2026"],[2,22,6,"01/2027"],[2,22,7,"01/2027"],[2,25,9,"12/2026"],[2,25,20,"12T/2026"],[2,25,10,"01/2027"],[2,28,11,"12/2026"],[2,28,21,""],[2,28,22,""],[2,28,23,""],[2,28,24,""],[3,8,0,"02/2027"],[3,10,16,"02/2027"],[3,15,2,"02/2027"],[3,19,8,"02/2027"],[3,22,17,"02/2027"],[3,22,18,"02/2027"],[3,22,4,"02/2027"],[3,22,5,"01/2027"],[3,22,6,"02/2027"],[3,22,7,"02/2027"],[3,25,9,"01/2027"],[3,25,10,"02/2027"],[3,31,11,"01/2027"],[3,31,25,""],[3,31,26,""],[4,7,0,"03/2027"],[4,12,16,"03/2027"],[4,15,2,"03/2027"],[4,15,27,""],[4,15,28,""],[4,20,17,"03/2027"],[4,20,3,"03/2027 e 03T/2027"],[4,20,4,"03/2027"],[4,20,5,"02/2027"],[4,20,6,"03/2027"],[4,20,7,"03/2027"],[4,21,8,"03/2027"],[4,26,9,"02/2027"],[4,26,10,"03/2027"],[4,30,11,"02/2027"],[4,30,14,"03T/2027"],[4,30,15,"03T/2027"],[5,7,0,"04/2027"],[5,10,16,"04/2027"],[5,17,2,"04/2027"],[5,20,17,"04/2027"],[5,20,18,"04/2027"],[5,20,4,"04/2027"],[5,20,5,"03/2027"],[5,20,19,"03T/2027"],[5,20,6,"04/2027"],[5,20,7,"04/2027"],[5,21,8,"04/2027"],[5,25,9,"03/2027"],[5,25,20,"03T/2027"],[5,25,10,"04/2027"],[5,31,11,"03/2027"],[5,31,29,""],[5,31,30,""],[6,7,0,"05/2027"],[6,11,16,"05/2027"],[6,15,2,"05/2027"],[6,21,17,"05/2027"],[6,21,18,"05/2027"],[6,21,4,"05/2027"],[6,21,5,"04/2027"],[6,21,6,"05/2027"],[6,21,7,"05/2027"],[6,22,8,"05/2027"],[6,25,9,"04/2027"],[6,25,10,"05/2027"],[6,30,11,"04/2027"],[6,30,31,""],[7,7,0,"06/2027"],[7,12,16,"06/2027"],[7,15,2,"06/2027"],[7,15,32,""],[7,20,17,"06/2027"],[7,20,3,"06/2027 e 06T/2027"],[7,20,4,"06/2027"],[7,20,33,""],[7,20,5,"05/2027"],[7,20,6,"06/2027"],[7,20,7,"06/2027"],[7,21,8,"06/2027"],[7,26,9,"05/2027"],[7,26,10,"06/2027"],[7,31,11,"05/2027"],[7,31,14,"06T/2027"],[7,31,15,"06T/2027"],[7,31,34,""],[7,31,35,""],[8,25,17,"07/2027"],[8,26,36,""],[8,31,0,"07/2027"],[8,31,16,"07/2027"],[8,31,2,"07/2027"],[8,31,18,"07/2027"],[8,31,4,"07/2027"],[8,31,8,"07/2027"],[8,31,11,"06/2027"],[8,31,37,""],[8,31,6,"07/2027"],[8,31,7,"07/2027"],[8,31,10,"07/2027"],[9,7,0,"08/2027"],[9,10,16,"08/2027"],[9,15,2,"08/2027"],[9,20,17,"08/2027"],[9,20,18,"08/2027"],[9,20,4,"08/2027"],[9,20,38,""],[9,20,5,"06/2027"],[9,20,5,"07/2027"],[9,20,19,"06T/2027"],[9,20,6,"08/2027"],[9,20,7,"08/2027"],[9,21,8,"08/2027"],[9,27,9,"06/2027"],[9,27,9,"07/2027"],[9,27,20,"06T/2027"],[9,27,10,"08/2027"],[9,30,11,"07/2027"],[9,30,39,""],[9,30,40,""],[10,7,0,"09/2027"],[10,11,16,"09/2027"],[10,15,2,"09/2027"],[10,20,17,"09/2027"],[10,20,3,"09/2027 e 09T/2027"],[10,20,4,"09/2027"],[10,20,5,"08/2027"],[10,20,6,"09/2027"],[10,20,7,"09/2027"],[10,22,8,"09/2027"],[10,25,9,"08/2027"],[10,25,10,"09/2027"],[10,31,11,"08/2027"],[10,31,14,"09T/2027"],[10,31,15,"09T/2027"],[10,31,41,""],[11,8,0,"10/2027"],[11,10,16,"10/2027"],[11,15,2,"10/2027"],[11,22,17,"10/2027"],[11,22,18,"10/2027"],[11,22,4,"10/2027"],[11,22,8,"10/2027"],[11,22,5,"09/2027"],[11,22,19,"09T/2027"],[11,22,6,"10/2027"],[11,22,7,"10/2027"],[11,25,9,"09/2027"],[11,25,20,"09T/2027"],[11,25,10,"10/2027"],[11,30,11,"09/2027"],[11,30,42,""],[11,30,43,""],[12,7,0,"11/2027"],[12,10,16,"11/2027"],[12,15,2,"11/2027"],[12,15,44,""],[12,15,45,""],[12,20,17,"11/2027"],[12,20,18,"11/2027"],[12,20,4,"11/2027"],[12,20,46,""],[12,20,5,"10/2027"],[12,20,6,"11/2027"],[12,20,7,"11/2027"],[12,23,8,"11/2027"],[12,27,9,"10/2027"],[12,27,10,"11/2027"],[12,31,11,"10/2027"],[12,31,47,""]];

/* ---------- Assistente NOXX (sem IA, sem cookies, sem pedidos externos até o cliente pedir uma pessoa) ---------- */
(window.requestIdleCallback||(f=>setTimeout(f,1)))(function(){ /* monta o assistente quando o browser estiver livre, para não atrasar o arranque da página */
'use strict';
/* Chat ao vivo com a equipa (Crisp). Fica vazio até a NOXX criar a conta: cole aqui o Website ID do Crisp. */
const CRISP_ID=''; /* ao ativar: acrescentar os domínios do Crisp à Content-Security-Policy em vercel.json */

const T={pt:{
 open:'Dúvidas? Pergunte ao assistente',title:'Assistente NOXX',subOn:'Equipa disponível agora',subOff:'Equipa disponível em dias úteis',close:'Fechar',
 hi:'Olá! Sou o assistente automático da NOXX. Escolha um tema ou escreva a sua pergunta. Se eu não souber responder, passo-o à nossa equipa.',
 note:'Este é um chat automático e não substitui o aconselhamento da equipa.',
 ph:'Escreva a sua pergunta…',send:'Enviar',topics:'Temas',back:'← Outros temas',about:'Sobre {t}, posso ajudar com:',
 src:{m:'Fonte: Manual do Empresário 2027',s:'Fonte: site da NOXX'},
 ok:'Isto respondeu à sua pergunta?',yes:'Sim, obrigado',no:'Não, falar com a equipa',more:'Outra pergunta',
 glad:'Ainda bem! Se precisar de mais alguma coisa, estou por aqui.',
 found:'Encontrei estas respostas. Alguma serve?',none:'Nenhuma destas: falar com a equipa',
 dunno:'Não tenho uma resposta segura para isso. Para não lhe dar informação errada, o melhor é falar com a nossa equipa.',
 caseq:'Situações como essa dependem do seu caso e devem ser vistas pela nossa equipa, que lhe responde com segurança.',
 advice:'Essa pergunta depende do seu caso concreto, e este assistente não dá aconselhamento fiscal. A nossa equipa analisa a sua situação.',
 hello:'Olá! Em que posso ajudar? Escolha um tema ou escreva a sua pergunta.',thanks:'De nada! Se precisar de mais alguma coisa, estou por aqui.',
 team:'Falar com a equipa',teamIntro:'Fale com a nossa equipa:',openNow:'Estamos disponíveis agora (até às {h}).',closedNow:'Neste momento estamos fora do horário (segunda a sexta, 9h–13h e 14h–18h). Escreva-nos e respondemos no próximo dia útil.',
 live:'Conversar agora',msg:'Escrever à equipa',call:'Ligar +351 213 536 538',
 next:'Próximos prazos fiscais:',all:'Todos',cats:{v:'IVA',i:'IRS / IRC',s:'Seg. Social e pessoal',o:'Outros'},agenda:'Ver agenda fiscal no site',noMore:'Não há mais prazos para 2027.',showMore:'Mostrar mais',
 fName:'Nome',fMail:'E-mail',fMsg:'A sua pergunta',fOk:'Aceito que a NOXX use estes dados para responder à minha pergunta (<a href="/privacidade.html" target="_blank">política de privacidade</a>).',fSend:'Enviar mensagem',fSending:'A enviar…',
 fErr1:'Indique o seu nome e um e-mail válido.',fErr2:'Escreva a sua pergunta.',fErr3:'Para enviar, aceite o tratamento dos dados.',
 fDone:'Obrigado, {n}. A sua mensagem foi enviada à equipa e respondemos para {e} em dias úteis.',fFail:'Não foi possível enviar agora. Tente novamente ou ligue <a href="tel:+351213536538">+351 213 536 538</a>.',
 liveLoad:'A abrir a conversa com a equipa…',M:['jan.','fev.','mar.','abr.','mai.','jun.','jul.','ago.','set.','out.','nov.','dez.'],W:['dom.','seg.','ter.','qua.','qui.','sex.','sáb.']
},en:{
 open:'Questions? Ask our assistant',title:'NOXX Assistant',subOn:'Team available now',subOff:'Team available on business days',close:'Close',
 hi:'Hello! I\'m NOXX\'s automatic assistant. Pick a topic or type your question. If I can\'t answer, I\'ll pass you on to our team.',
 note:'This is an automated chat and does not replace advice from the team.',
 ph:'Type your question…',send:'Send',topics:'Topics',back:'← Other topics',about:'About {t}, I can help with:',
 src:{m:'Source: Business Owner\'s Handbook 2027',s:'Source: NOXX website'},
 ok:'Did this answer your question?',yes:'Yes, thanks',no:'No, talk to the team',more:'Another question',
 glad:'Great! If you need anything else, I\'m here.',
 found:'I found these answers. Does any of them help?',none:'None of these: talk to the team',
 dunno:'I don\'t have a reliable answer to that. So as not to give you wrong information, it\'s best to talk to our team.',
 caseq:'Situations like that depend on your case and should be handled by our team, who will give you a reliable answer.',
 advice:'That depends on your specific case, and this assistant does not give tax advice. Our team will look at your situation.',
 hello:'Hello! How can I help? Pick a topic or type your question.',thanks:'You\'re welcome! If you need anything else, I\'m here.',
 team:'Talk to the team',teamIntro:'Talk to our team:',openNow:'We\'re available now (until {h}).',closedNow:'We\'re currently closed (Monday to Friday, 9:00–13:00 and 14:00–18:00). Write to us and we\'ll reply on the next business day.',
 live:'Chat now',msg:'Write to the team',call:'Call +351 213 536 538',
 next:'Upcoming tax deadlines:',all:'All',cats:{v:'VAT',i:'IRS / IRC',s:'Social Security & staff',o:'Other'},agenda:'See the tax calendar on the site',noMore:'There are no more deadlines for 2027.',showMore:'Show more',
 fName:'Name',fMail:'E-mail',fMsg:'Your question',fOk:'I agree that NOXX may use this data to answer my question (<a href="/privacidade.html" target="_blank">privacy policy</a>).',fSend:'Send message',fSending:'Sending…',
 fErr1:'Please enter your name and a valid e-mail.',fErr2:'Please type your question.',fErr3:'To send, please accept the data processing.',
 fDone:'Thank you, {n}. Your message was sent to the team and we\'ll reply to {e} on business days.',fFail:'We couldn\'t send it right now. Please try again or call <a href="tel:+351213536538">+351 213 536 538</a>.',
 liveLoad:'Opening the chat with the team…',M:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],W:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
}};

const lang=()=>/^en/i.test(document.documentElement.lang)?'en':'pt';
let L=lang(),t=T[L];const li=()=>L==='en'?1:0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9€ ]+/g,' ');
const STOP=new Set('a o os as e de do da dos das em no na nos nas um uma uns umas para por com que qual quais quando como onde se eu meu minha meus minhas tenho ter posso devo ao aos e ou mais muito sobre sao esta este isso isto pelo pela the a an of to in on for is are do does i my me and or what when how where which can with your you it at be'.split(' '));
const words=s=>norm(s).split(/\s+/).filter(w=>w.length>2&&!STOP.has(w));

/* ---------- estilo ---------- */
const css=`
.nxa-fab{position:fixed;right:22px;bottom:22px;z-index:60;display:flex;align-items:center;gap:0;height:58px;padding:0;border:0;background:var(--navy,#16385F);color:#fff;border-radius:29px;box-shadow:0 10px 30px rgba(22,56,95,.35);cursor:pointer;font:700 15px Quicksand,sans-serif;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,bottom .4s,opacity .3s}
.nxa-fab:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(22,56,95,.42)}
.nxa-fab:focus-visible{outline:3px solid var(--ol,#9DB03F);outline-offset:3px}
.nxa-fab .nxa-ic{width:58px;height:58px;display:grid;place-items:center;flex:none}
.nxa-fab .nxa-ic svg{width:26px;height:26px}
.nxa-fab .nxa-tx{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .5s cubic-bezier(.2,.8,.2,1),padding .5s;padding-right:0}
.nxa-fab.nxa-pill .nxa-tx,.nxa-fab:hover .nxa-tx{max-width:300px;padding-right:22px}
.nxa-fab .nxa-dot{position:absolute;top:10px;left:40px;width:10px;height:10px;border-radius:50%;background:var(--ol,#9DB03F);box-shadow:0 0 0 2px var(--navy,#16385F)}
.nxa-on .nxa-fab{opacity:0;pointer-events:none;transform:scale(.8)}
.nxa{position:fixed;right:22px;bottom:22px;z-index:61;width:390px;height:min(640px,calc(100vh - 44px));display:flex;flex-direction:column;background:#fff;color:var(--ink,#0f2238);box-shadow:0 24px 70px rgba(15,34,56,.28);border-radius:14px;overflow:hidden;transform-origin:100% 100%;transform:scale(.6) translateY(30px);opacity:0;visibility:hidden;transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s,visibility 0s .45s;font:400 15px/1.55 "Nunito Sans",system-ui,sans-serif}
.nxa-on .nxa{transform:none;opacity:1;visibility:visible;transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s,visibility 0s}
.nxa-h{background:var(--navy,#16385F);color:#fff;padding:16px 16px 16px 20px;display:flex;align-items:center;gap:12px;flex:none;position:relative;overflow:hidden}
.nxa-h::after{content:"";position:absolute;right:-30px;top:-30px;width:120px;height:120px;background:radial-gradient(circle,rgba(157,176,63,.35),transparent 70%)}
.nxa-h .nxa-lg{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.12);display:grid;place-items:center;flex:none;color:var(--ol,#9DB03F)}
.nxa-h .nxa-lg svg{width:18px;height:18px}
.nxa-h b{display:block;font:700 17px Quicksand,sans-serif}
.nxa-h small{display:flex;align-items:center;gap:6px;font-size:12.5px;opacity:.8}
.nxa-h small i{width:7px;height:7px;border-radius:50%;background:#8a96a3}.nxa-h small i.nxa-live{background:var(--ol,#9DB03F);box-shadow:0 0 0 3px rgba(157,176,63,.25)}
.nxa-x{margin-left:auto;width:38px;height:38px;border:0;background:transparent;color:#fff;cursor:pointer;border-radius:50%;display:grid;place-items:center;position:relative;z-index:1;transition:background .2s}
.nxa-x:hover{background:rgba(255,255,255,.12)}.nxa-x svg{width:20px;height:20px}
.nxa-log{flex:1;overflow-y:auto;padding:18px 16px 8px;display:flex;flex-direction:column;gap:10px;background:var(--grey,#f3f5f7);overscroll-behavior:contain;scroll-behavior:smooth}
.nxa-m{max-width:88%;padding:11px 14px;border-radius:14px;background:#fff;box-shadow:0 1px 2px rgba(15,34,56,.06);animation:nxa-in .4s cubic-bezier(.2,.8,.2,1) both;word-wrap:break-word}
.nxa-m.b{border-top-left-radius:4px;align-self:flex-start}
.nxa-m.u{align-self:flex-end;background:var(--blue,#375F8D);color:#fff;border-top-right-radius:4px}
.nxa-m p{margin:0 0 8px}.nxa-m p:last-child{margin:0}.nxa-m ul,.nxa-m ol{margin:4px 0 6px;padding-left:20px}.nxa-m li{margin:2px 0}
.nxa-m a{color:var(--blue,#375F8D);font-weight:700}.nxa-m b{font-weight:700}
.nxa-m .nxa-src{display:block;margin-top:8px;font-size:12px;color:var(--soft,#55667a)}
.nxa-m .nxa-go{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.nxa-m .nxa-go a{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid var(--navy,#16385F);color:var(--navy,#16385F);font:700 13px Quicksand,sans-serif;text-decoration:none;border-radius:4px;transition:background .2s,color .2s}
.nxa-m .nxa-go a:hover{background:var(--navy,#16385F);color:#fff}
.nxa-note{font-size:12px;color:var(--soft,#55667a);text-align:center;padding:2px 8px 4px;animation:nxa-in .4s both}
.nxa-c{display:flex;flex-wrap:wrap;gap:7px;align-self:flex-start;max-width:100%;animation:nxa-in .45s .08s cubic-bezier(.2,.8,.2,1) both}
.nxa-c button{border:1px solid #c9d3de;background:#fff;color:var(--navy,#16385F);padding:8px 13px;border-radius:18px;font:600 13.5px/1.3 "Nunito Sans",system-ui,sans-serif;cursor:pointer;text-align:left;transition:border-color .2s,background .2s,color .2s,transform .2s}
.nxa-c button:hover{border-color:var(--navy,#16385F);transform:translateY(-1px)}
.nxa-c button.nxa-pri{background:var(--navy,#16385F);color:#fff;border-color:var(--navy,#16385F)}
.nxa-c button.nxa-pri:hover{background:var(--blue,#375F8D)}
.nxa-c button.nxa-ol{border-color:var(--ol2,#869E4F)}
.nxa-c button:disabled{opacity:.45;cursor:default;transform:none}
.nxa-c.nxa-col{flex-direction:column;align-items:stretch;width:88%}
.nxa-m .nxa-dl{list-style:none;margin:6px 0 0;padding:0}
.nxa-m .nxa-dl li{margin:0;display:flex;gap:10px;padding:7px 0;border-top:1px solid var(--line,#dfe5ec)}.nxa-dl li:first-child{border-top:0}
.nxa-dl .nxa-d{flex:none;width:44px;text-align:center;font:700 18px/1 Quicksand,sans-serif;color:var(--navy,#16385F)}
.nxa-dl .nxa-d small{display:block;font:600 11px "Nunito Sans",sans-serif;color:var(--soft,#55667a);margin-top:3px;text-transform:uppercase}
.nxa-dl .nxa-n{font-size:14px;line-height:1.35}.nxa-dl .nxa-n small{display:block;color:var(--soft,#55667a);font-size:12px}
.nxa-f{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line,#dfe5ec);background:#fff;flex:none}
.nxa-f input{flex:1;min-width:0;border:1px solid #c9d3de;border-radius:22px;padding:11px 16px;font:400 15px "Nunito Sans",system-ui,sans-serif;color:var(--ink,#0f2238);outline:none;transition:border-color .2s,box-shadow .2s}
.nxa-f input:focus{border-color:var(--blue,#375F8D);box-shadow:0 0 0 3px rgba(55,95,141,.15)}
.nxa-f button{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:var(--navy,#16385F);color:#fff;cursor:pointer;display:grid;place-items:center;transition:background .2s,transform .2s}
.nxa-f button:hover{background:var(--blue,#375F8D);transform:scale(1.05)}.nxa-f button svg{width:20px;height:20px}
.nxa-t{display:flex;justify-content:center;padding:0 12px 10px;background:#fff;flex:none}
.nxa-t button{border:0;background:none;color:var(--blue,#375F8D);font:700 13px Quicksand,sans-serif;cursor:pointer;padding:4px 8px;display:inline-flex;align-items:center;gap:6px}
.nxa-t button:hover{text-decoration:underline}.nxa-t svg{width:15px;height:15px}
.nxa-fm{display:grid;gap:8px;margin:8px 0 0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}
.nxa-fm input:not([type=checkbox]),.nxa-fm textarea{margin:0;width:100%;box-sizing:border-box;border:1px solid #c9d3de;border-radius:6px;padding:9px 11px;font:400 14px "Nunito Sans",system-ui,sans-serif;color:var(--ink,#0f2238);background:#fff}
.nxa-fm input:focus,.nxa-fm textarea:focus{outline:none;border-color:var(--blue,#375F8D);box-shadow:0 0 0 3px rgba(55,95,141,.15)}
.nxa-fm textarea{min-height:76px;resize:vertical}
.nxa-fm label.nxa-ck{display:flex;gap:8px;font-size:12.5px;line-height:1.4;color:var(--soft,#55667a);align-items:flex-start}
.nxa-fm label.nxa-ck input{width:16px;height:16px;margin:2px 0 0;padding:0;flex:none;accent-color:var(--navy,#16385F)}
.nxa-fm .nxa-hp{position:absolute;left:-5000px}
.nxa-fm button{justify-self:start;border:0;background:var(--navy,#16385F);color:#fff;padding:10px 18px;border-radius:4px;font:700 14px Quicksand,sans-serif;cursor:pointer}
.nxa-fm button:disabled{opacity:.6}
.nxa-fm .nxa-er{color:#b3261e;font-size:13px;min-height:0}
.nxa-ty{display:flex;gap:4px;padding:14px 16px}.nxa-ty i{width:7px;height:7px;border-radius:50%;background:#a9b6c4;animation:nxa-b 1s infinite}.nxa-ty i:nth-child(2){animation-delay:.15s}.nxa-ty i:nth-child(3){animation-delay:.3s}
@keyframes nxa-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes nxa-b{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-4px);opacity:1}}
@media (max-width:820px){.nxa-fab{right:16px;bottom:16px;height:54px}.nxa-fab .nxa-ic{width:54px;height:54px}.nxa-dock .nxa-fab{bottom:72px}.nxa-fab.nxa-pill .nxa-tx{max-width:0;padding-right:0}}
@media (max-width:560px){.nxa{right:0;bottom:0;width:100%;height:100%;height:100dvh;border-radius:0}.nxa-f input{font-size:16px}}
@media (prefers-reduced-motion:reduce){.nxa,.nxa-fab,.nxa-m,.nxa-c,.nxa-note,.nxa-fab .nxa-tx{transition:none!important;animation:none!important}.nxa-log{scroll-behavior:auto}.nxa-ty i{animation:none}}
.nxa-crisp-hidden .crisp-client{display:none!important}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const IC={
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01" stroke-width="2.6"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
 mark:'<svg viewBox="0 0 40 40"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M8 6l24 28M7 34l9-12M24 15l7-9"/></g></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'
};

/* ---------- DOM ---------- */
const fab=document.createElement('button');fab.type='button';fab.className='nxa-fab';fab.setAttribute('aria-haspopup','dialog');
fab.innerHTML=`<span class="nxa-ic">${IC.chat}</span><span class="nxa-tx"></span><span class="nxa-dot" aria-hidden="true"></span>`;
const box=document.createElement('section');box.className='nxa';box.setAttribute('role','dialog');box.setAttribute('aria-modal','false');box.setAttribute('aria-labelledby','nxa-title');box.hidden=false;box.inert=true;
box.innerHTML=`<div class="nxa-h"><span class="nxa-lg">${IC.mark}</span><div><b id="nxa-title"></b><small><i></i><span class="nxa-s"></span></small></div><button type="button" class="nxa-x">${IC.x}</button></div>
<div class="nxa-log" aria-live="polite"></div>
<form class="nxa-f" autocomplete="off"><input type="text" maxlength="300"><button type="submit">${IC.send}</button></form>
<div class="nxa-t"><button type="button">${IC.user}<span></span></button></div>`;
document.body.append(fab,box);
const log=box.querySelector('.nxa-log'),inp=box.querySelector('.nxa-f input'),xb=box.querySelector('.nxa-x');
let started=false,lastQ='';

function labels(){
 fab.querySelector('.nxa-tx').textContent=t.open;fab.setAttribute('aria-label',t.open);
 box.querySelector('#nxa-title').textContent=t.title;xb.setAttribute('aria-label',t.close);
 inp.placeholder=t.ph;inp.setAttribute('aria-label',t.ph);box.querySelector('.nxa-f button').setAttribute('aria-label',t.send);
 box.querySelector('.nxa-t span').textContent=t.team;
 const o=isOpen();box.querySelector('.nxa-h i').className=o?'nxa-live':'';box.querySelector('.nxa-h .nxa-s').textContent=o?t.subOn:t.subOff;
}

/* horário de Lisboa: seg–sex, 9h–13h e 14h–18h */
function lisbon(){const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());const g=k=>(p.find(x=>x.type===k)||{}).value;return{wd:g('weekday'),m:(+g('hour')%24)*60+ +g('minute')}}
function isOpen(){const n=lisbon();if(n.wd==='Sat'||n.wd==='Sun')return false;return(n.m>=540&&n.m<780)||(n.m>=840&&n.m<1080)}
function until(){return lisbon().m<780?(L==='en'?'13:00':'13h'):(L==='en'?'18:00':'18h')}

/* ---------- mensagens ---------- */
function scroll(){requestAnimationFrame(()=>{const u=[...log.querySelectorAll('.nxa-m.u')].pop();if(u&&log.scrollHeight-u.offsetTop>log.clientHeight)log.scrollTop=u.offsetTop-12;else log.scrollTop=log.scrollHeight})}
function bot(html,cls=''){const d=document.createElement('div');d.className='nxa-m b '+cls;d.innerHTML=html;log.appendChild(d);scroll();return d}
function me(text){const d=document.createElement('div');d.className='nxa-m u';d.textContent=text;log.appendChild(d);scroll()}
function note(text){const d=document.createElement('div');d.className='nxa-note';d.textContent=text;log.appendChild(d)}
function chips(items,col){const w=document.createElement('div');w.className='nxa-c'+(col?' nxa-col':'');
 items.forEach(([lab,fn,cls])=>{const b=document.createElement('button');b.type='button';b.textContent=lab;if(cls)b.className=cls;
  b.onclick=()=>{w.querySelectorAll('button').forEach(x=>x.disabled=true);fn(lab)};w.appendChild(b)});
 log.appendChild(w);scroll();return w}
function typing(fn){const d=document.createElement('div');d.className='nxa-m b nxa-ty';d.innerHTML='<i></i><i></i><i></i>';log.appendChild(d);scroll();
 const ms=matchMedia('(prefers-reduced-motion:reduce)').matches?0:420;setTimeout(()=>{d.remove();fn()},ms)}

function home(){bot(esc(t.hi));note(t.note);topicChips()}
function topicChips(){chips([...TOPICS.map(x=>[x[li()+1],()=>topic(x[0])]),[t.team,()=>handoff(),'nxa-ol']])}
function topic(id){const tp=TOPICS.find(x=>x[0]===id);me(tp[li()+1]);
 typing(()=>{bot(esc(t.about.replace('{t}',tp[li()+1].toLowerCase())));
  chips([...KB.filter(e=>e.t===id).map(e=>[e.q[li()],()=>answer(e)]),[t.back,()=>{me(t.topics);typing(topicChips)}]],true)})}

function answer(e,silent){if(!silent)me(e.q[li()]);
 (silent?f=>f():typing)(()=>{
  if(e.fn==='next')return deadlines();
  if(e.fn==='agenda'){bot(`<p>${esc(e.q[li()])}</p><div class="nxa-go"><a href="#agenda">${esc(t.agenda)}</a></div>`).querySelector('a').onclick=closeSoon;return deadlines()}
  let h=e.a[li()];
  if(e.go)h+=`<div class="nxa-go">${e.go.map(g=>`<a href="${g[2]}"${/^http/.test(g[2])?' target="_blank" rel="noopener"':''}>${esc(g[li()])}</a>`).join('')}</div>`;
  const m=bot(h);m.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',closeSoon));
  if(e.handoff)return teamOptions();
  feedback()})}
function feedback(){bot(esc(t.ok));chips([[t.yes,y=>{me(y);typing(()=>{bot(esc(t.glad));topicChips()})}],[t.no,n=>{me(n);typing(teamOptions)},'nxa-pri'],[t.more,m=>{me(m);typing(topicChips)}]])}

/* prazos a partir do calendário do Manual */
let dcat='',dn=6;
function deadlines(){dcat='';dn=6;renderDL(bot(''))}
function renderDL(m){
 const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const list=CAL.map(r=>({d:new Date(2027,r[0]-1,r[1]),l:CAL_L[r[2]],p:r[3]})).filter(x=>x.d>=today&&(!dcat||x.l[2]===dcat));
 const show=list.slice(0,dn);
 const per=p=>p?(L==='en'?p.replace(' e ',' and '):p):'';
 m.innerHTML=`<p>${esc(t.next)}</p>`+(show.length?`<ul class="nxa-dl">${show.map(x=>`<li><span class="nxa-d">${x.d.getDate()}<small>${t.M[x.d.getMonth()]}</small></span><span class="nxa-n">${esc(x.l[li()])}${x.p?`<small>${L==='en'?'Period':'Período'}: ${esc(per(x.p))}</small>`:''}</span></li>`).join('')}</ul>`:`<p>${esc(t.noMore)}</p>`)+
  `<div class="nxa-go"><a href="#agenda">${esc(t.agenda)}</a></div>`;
 m.querySelector('.nxa-go a').onclick=closeSoon;
 const c=chips([[t.all,()=>{dcat='';dn=6;again(m,c)},dcat?'':'nxa-pri'],...Object.keys(t.cats).map(k=>[t.cats[k],()=>{dcat=k;dn=6;again(m,c)},dcat===k?'nxa-pri':'']),...(list.length>dn?[[t.showMore,()=>{dn+=8;again(m,c)}]]:[]),[t.back,()=>{me(t.topics);typing(topicChips)}]]);
 c.querySelectorAll('button').forEach(b=>b.disabled=false);
 function again(m,c){c.remove();renderDL(m);scroll()}
}

/* pesquisa por palavras */
const CASE=/\b(divida|dividas|coima|coimas|multa|penhora|inspecao|notificacao|notificado|atraso|atrasado|esqueci|penalty|fine|debt|late|inspection|notice)\b/;
const ADV=/\b(devo|deveria|taxa de irs|taxa irs|escalao|escaloes|compensa|vale a pena|melhor opcao|melhor regime|qual e melhor|qual o melhor|posso deduzir|quanto (vou )?pag|quanto e que pago|simula|calcul|aconselh|tax rate|bracket|should i|is it better|better option|can i deduct|how much (will|do) i pay|calculate|advise)/;
function search(q){const w=words(q);if(!w.length)return[];
 return KB.map(e=>{const kk=norm(e.k+' '+e.q[0]+' '+e.q[1]),qq=norm(e.q[li()]),aa=norm(e.a?e.a[li()].replace(/<[^>]+>/g,' '):'');let s=0;
  w.forEach(x=>{const st=x.length>6?x.slice(0,6):x.replace(/s$/,''),re=new RegExp('\\b'+st);if(re.test(kk))s+=2;if(re.test(qq))s+=1.5;if(re.test(aa))s+=.5});
  return{e,s:s/Math.sqrt(w.length)}}).filter(x=>x.s>=1.6).sort((a,b)=>b.s-a.s)}
function ask(q){me(q);const n=norm(q).trim();const small=/^(ola|bom dia|boa tarde|boa noite|hello|hi|hey|good morning|good afternoon|obrigad|thank|ok)\b/.test(n)&&words(q).length<=2;if(!small)lastQ=q;
 typing(()=>{
  if(/^(ola|bom dia|boa tarde|boa noite|hello|hi|hey|good morning|good afternoon)\b/.test(n)&&words(q).length<=2){bot(esc(t.hello));return topicChips()}
  if(/^(obrigad|thank|ok obrigad|muito obrigad)/.test(n)){bot(esc(t.thanks));return}
  if(/\b(pessoa real|uma pessoa|humano|falar com (alguem|a equipa|uma pessoa|o contabilista)|atendimento|operador|real person|human|talk to (someone|a person|the team)|speak to)\b/.test(n))return teamOptions();
  const r=search(q);
  if(CASE.test(n)){bot(esc(t.caseq));return teamOptions()}
  if(ADV.test(n)){bot(esc(t.advice));if(r.length){bot(esc(t.found));chips([...r.slice(0,3).map(x=>[x.e.q[li()],()=>answer(x.e)]),[t.team,()=>{me(t.team);typing(teamOptions)},'nxa-pri']],true)}else teamOptions();return}
  if(!r.length){bot(esc(t.dunno));return teamOptions()}
  if(r.length===1||r[0].s>=r[1].s*1.35&&r[0].s>=2.5)return answer(r[0].e,true);
  bot(esc(t.found));chips([...r.slice(0,3).map(x=>[x.e.q[li()],()=>answer(x.e)]),[t.none,n=>{me(n);typing(teamOptions)},'nxa-ol']],true)})}

/* passar para uma pessoa */
function handoff(){me(t.team);typing(teamOptions)}
function teamOptions(){const o=isOpen();
 bot(`<p>${esc(t.teamIntro)}</p><p>${esc(o?t.openNow.replace('{h}',until()):t.closedNow)}</p>`);
 const items=[];
 if(CRISP_ID)items.push([t.live,()=>live(),'nxa-pri']);
 items.push([t.msg,()=>{me(t.msg);typing(form)},CRISP_ID?'':'nxa-pri']);
 items.push([t.call,()=>{location.href='tel:+351213536538'}]);
 items.push([t.back,()=>{me(t.topics);typing(topicChips)}]);
 const c=chips(items,true);
 /* ligar e escrever não fecham a conversa: voltam a ficar ativos */
 c.querySelectorAll('button').forEach((b,i)=>{const f=b.onclick;b.onclick=()=>{if(/^(Ligar|Call)/.test(b.textContent)){f();setTimeout(()=>c.querySelectorAll('button').forEach(x=>x.disabled=false),50)}else f()}})}

function form(){const m=bot(`<p>${esc(t.msg)}</p><form class="nxa-fm" novalidate>
 <input name="n" autocomplete="name" placeholder="${esc(t.fName)}" aria-label="${esc(t.fName)}" maxlength="120">
 <input name="e" type="email" autocomplete="email" placeholder="${esc(t.fMail)}" aria-label="${esc(t.fMail)}" maxlength="200">
 <textarea name="q" placeholder="${esc(t.fMsg)}" aria-label="${esc(t.fMsg)}" maxlength="3000"></textarea>
 <input class="nxa-hp" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
 <label class="nxa-ck"><input type="checkbox" name="ok"><span>${t.fOk}</span></label>
 <div class="nxa-er" role="alert"></div><button type="submit">${esc(t.fSend)}</button></form>`);
 const f=m.querySelector('form');f.q.value=lastQ;f.n.focus({preventScroll:true});
 f.onsubmit=async ev=>{ev.preventDefault();const er=f.querySelector('.nxa-er');const n=f.n.value.trim(),e=f.e.value.trim(),q=f.q.value.trim();
  if(!n||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)){er.textContent=t.fErr1;return}
  if(!q){er.textContent=t.fErr2;return}
  if(!f.ok.checked){er.textContent=t.fErr3;return}
  er.textContent='';const b=f.querySelector('button');b.disabled=true;b.textContent=t.fSending;
  let ok=false;try{const r=await fetch('/api/enviar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tipo:'duvida',_honey:f.hp.value,Nome:n,'E-mail':e,Mensagem:q,'Idioma do site':L==='en'?'Inglês':'Português','Página':location.pathname,'Recebido em':new Date().toLocaleString('pt-PT',{timeZone:'Europe/Lisbon'})})});ok=r.ok}catch(_){}
  if(ok){m.innerHTML=`<p>${esc(t.fDone.replace('{n}',n.split(/\s+/)[0]).replace('{e}',e))}</p>`;lastQ='';chips([[t.more,x=>{me(x);typing(topicChips)}]])}
  else{er.innerHTML=t.fFail;b.disabled=false;b.textContent=t.fSend}}}

/* chat ao vivo (Crisp): só carrega quando o cliente pede, por isso não há cookies antes disso */
function live(){me(t.live);bot(esc(t.liveLoad));
 const go=()=>{close();document.documentElement.classList.remove('nxa-crisp-hidden');window.$crisp.push(['do','chat:show']);window.$crisp.push(['do','chat:open']);if(lastQ)window.$crisp.push(['set','message:text',[lastQ]])};
 if(window.$crisp&&window.$crisp.is)return go();
 window.$crisp=[];window.CRISP_WEBSITE_ID=CRISP_ID;window.CRISP_RUNTIME_CONFIG={locale:L==='en'?'en':'pt'};
 window.$crisp.push(['safe',true]);window.$crisp.push(['config','color:theme',['blue']]);
 window.$crisp.push(['on','session:loaded',()=>setTimeout(go,50)]);
 window.$crisp.push(['on','chat:closed',()=>{window.$crisp.push(['do','chat:hide'])}]);
 const s=document.createElement('script');s.src='https://client.crisp.chat/l.js';s.async=true;document.head.appendChild(s)}

/* abrir / fechar */
let lastFocus=null;
function open(){if(document.documentElement.classList.contains('nxa-on'))return;lastFocus=document.activeElement;document.documentElement.classList.add('nxa-on');box.inert=false;fab.setAttribute('aria-expanded','true');fab.classList.remove('nxa-pill');
 if(!started){started=true;home()}setTimeout(()=>inp.focus({preventScroll:true}),matchMedia('(max-width:560px)').matches?400:60)}
function close(){document.documentElement.classList.remove('nxa-on');box.inert=true;fab.setAttribute('aria-expanded','false');if(lastFocus&&lastFocus!==document.body)lastFocus.focus({preventScroll:true});else fab.focus({preventScroll:true})}
function closeSoon(){setTimeout(close,120)}
fab.onclick=open;xb.onclick=close;
box.querySelector('.nxa-t button').onclick=()=>{if(!started)return;handoff()};
box.querySelector('.nxa-f').onsubmit=e=>{e.preventDefault();const q=inp.value.trim();if(!q)return;inp.value='';ask(q)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('nxa-on'))close()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-assistente]');if(a){e.preventDefault();open()}});

/* idioma: segue o botão PT/EN do site */
new MutationObserver(()=>{const n=lang();if(n===L)return;L=n;t=T[L];labels();if(started){log.innerHTML='';home()}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
/* subir o botão quando a barra fixa do telemóvel aparece */
const dock=document.getElementById('dock');if(dock)new MutationObserver(()=>document.documentElement.classList.toggle('nxa-dock',dock.classList.contains('on'))).observe(dock,{attributes:true,attributeFilter:['class']});
/* mostrar o texto do botão uma vez, alguns segundos depois de abrir o site */
setTimeout(()=>{if(!started){fab.classList.add('nxa-pill');setTimeout(()=>fab.classList.remove('nxa-pill'),6000)}},4000);
labels();fab.setAttribute('aria-expanded','false');
setInterval(labels,60000);
},{timeout:3000});
})();
