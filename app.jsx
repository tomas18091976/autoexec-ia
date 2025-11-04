// AutoExec IA — Edição Estática (sem backend), pronta para hospedar em qualquer lugar
// Usa React via CDN, Tailwind via CDN, e Babel para JSX no browser.

const { useState, useMemo, useEffect } = React;

// --------------------------- i18n ---------------------------
const DICT = {
  pt: {
    appTitle: "AutoExec IA",
    startDiag: "Começar Diagnóstico",
    viewServices: "Ver Serviços",
    iaSuggests: "IA Sugere Próximos Passos",
    symptom: "Sintoma principal",
    sound: "Som?",
    smell: "Cheiro?",
    dashLight: "Luz no painel?",
    starts: "Liga?",
    leaks: "Vazamentos?",
    yes: "Sim",
    no: "Não",
    uploadImg: "Foto do problema (opcional)",
    uploadAudio: "Áudio do ruído (opcional)",
    runAI: "Analisar com IA (demo)",
    confidence: "Confiança",
    open: "Abrir",
    diagFlow: "Fluxo de Diagnóstico (Passo a Passo)",
    services: "Serviços",
    library: "Biblioteca",
    costs: "Custos & ROI",
    resources: "Recursos",
    safety: "Segurança",
    account: "Conta",
    vin: "VIN/Modelo",
    tools: "Ferramentas",
    parts: "Peças/Consumíveis",
    safetyTitle: "Segurança",
    steps: "Passos Detalhados",
    tips: "Dicas",
    print: "Imprimir Guia",
    done: "Marcar como concluído",
    login: "Entrar",
    logout: "Sair",
    email: "Email",
    name: "Nome",
    save: "Guardar",
    purchaseOptions: "Opções de Compra",
    budget: "Económico",
    standard: "Intermédio",
    premium: "Premium",
    addToCart: "Ver Loja",
    selectLang: "Idioma",
    vinDecoder: "Decodificador VIN / Dados do Veículo",
    decode: "Decodificar",
    vehicle: "Veículo",
    estSavings: "Poupança Pessoal Estimada",
    estRevenue: "Receita como Serviço",
    selectServices: "Selecione serviços",
    results: "Resultados",
    createOS: "Criar Orçamento/OS",
    customer: "Cliente",
    phone: "Telemóvel",
    licensePlate: "Matrícula",
    notes: "Notas",
    generate: "Gerar",
  }
};

// --------------------------- Dados de Serviços ---------------------------
const SERVICES = [
  {
    id: "oil-change",
    title: "Mudança de Óleo & Filtro",
    difficulty: "Fácil",
    time: "30–60 min",
    cost: "€20–€60 (materiais)",
    tools: ["Macaco + Cavaletes", "Chave de bujão", "Recipiente de drenagem", "Funil", "Chave de filtro"],
    parts: ["Óleo (manual)", "Filtro de óleo", "Anilha do bujão", "Luvas"],
    safety: [
      "Use cavaletes; nunca confie só no macaco.",
      "Motor morno pode queimar; atenção.",
      "Descarte óleo usado em ecocentro.",
    ],
    steps: [
      "Aquecer levemente o motor e desligar.",
      "Levantar a frente e apoiar nos cavaletes.",
      "Soltar bujão do cárter e drenar o óleo.",
      "Retirar filtro antigo, lubrificar junta do novo e instalar.",
      "Apertar bujão com torque correto e reabastecer com óleo.",
      "Verificar vazamentos e nível após ligar o motor.",
    ],
    tips: ["Registar quilometragem e tipo de óleo.", "Usar torquímetro quando possível."],
    shops: {
      budget: [{ name: "Kit Básico", url: "#" }],
      standard: [{ name: "Óleo sintético + filtro", url: "#" }],
      premium: [{ name: "Kit OEM completo", url: "#" }],
    },
  },
  {
    id: "brake-pads",
    title: "Substituição de Pastilhas de Travão",
    difficulty: "Médio",
    time: "60–120 min",
    cost: "€30–€120",
    tools: ["Chave de rodas", "Cavaletes", "Soquetes", "Abre pistão", "Trava-roscas"],
    parts: ["Pastilhas compatíveis", "Graxa para travões", "Parafusos novos", "Limpa travões"],
    safety: [
      "Nunca pressione o travão com pinça desmontada.",
      "Use máscara ao limpar pó de travão.",
      "Apoie o carro de forma segura nos cavaletes.",
    ],
    steps: [
      "Afrouxar porcas, levantar e apoiar.",
      "Remover roda e aceder à pinça.",
      "Retirar pastilhas, limpar e recolher pistão.",
      "Instalar pastilhas novas com graxa nos apoios.",
      "Apertar ao torque e bombear o pedal para firmar.",
    ],
    tips: ["Fazer cama das pastilhas.", "Conferir nível do fluido."],
    shops: {
      budget: [{ name: "Pastilhas genéricas", url: "#" }],
      standard: [{ name: "Pastilhas semi-metálicas", url: "#" }],
      premium: [{ name: "Pastilhas cerâmicas premium", url: "#" }],
    },
  },
  {
    id: "battery",
    title: "Substituição de Bateria",
    difficulty: "Fácil",
    time: "10–30 min",
    cost: "€60–€150",
    tools: ["Chaves/soquetes", "Luvas", "Memória OBD (opcional)", "Escova de terminais"],
    parts: ["Bateria compatível", "Protetor de terminais"],
    safety: ["Desligar primeiro o terminal negativo.", "Evitar faíscas.", "Reciclar corretamente."],
    steps: [
      "Guardar presets de rádio.",
      "Desligar negativo e positivo, soltar braçadeira e remover.",
      "Limpar terminais; instalar nova bateria e ligar positivo→negativo.",
    ],
    tips: ["Conferir CCA e dimensões."],
    shops: {
      budget: [{ name: "Bateria económica", url: "#" }],
      standard: [{ name: "Bateria selada", url: "#" }],
      premium: [{ name: "AGM premium", url: "#" }],
    },
  },
  {
    id: "spark-plugs",
    title: "Substituição de Velas de Ignição",
    difficulty: "Médio",
    time: "45–120 min",
    cost: "€20–€80",
    tools: ["Chave de vela", "Torquímetro", "Soprador", "Dielétrico"],
    parts: ["Velas (grau térmico certo)", "Bobinas/cabos (se gastos)"],
    safety: ["Motor frio.", "Não deixar sujidade cair nos poços."],
    steps: [
      "Desconectar bobina/cabo e limpar o poço.",
      "Desapertar vela antiga; conferir folga da nova.",
      "Aplicar ligeiro dielétrico e apertar ao torque.",
    ],
    tips: ["Fazer um cilindro de cada vez."],
    shops: {
      budget: [{ name: "Velas cobre", url: "#" }],
      standard: [{ name: "Velas platina", url: "#" }],
      premium: [{ name: "Velas iridium", url: "#" }],
    },
  },
  {
    id: "air-filter",
    title: "Troca de Filtro de Ar do Motor",
    difficulty: "Fácil",
    time: "5–15 min",
    cost: "€10–€30",
    tools: ["Chave de fenda", "Pano"],
    parts: ["Filtro de ar compatível"],
    safety: ["Motor desligado.", "Não deixar sujidade entrar."],
    steps: ["Abrir caixa, retirar antigo, limpar, instalar novo, fechar."],
    tips: ["Verificar a cada 10–15 mil km."],
    shops: {
      budget: [{ name: "Filtro genérico", url: "#" }],
      standard: [{ name: "Filtro papel premium", url: "#" }],
      premium: [{ name: "Filtro desempenho", url: "#" }],
    },
  },
  {
    id: "obd-codes",
    title: "Leitura de Códigos OBD-II (Check Engine)",
    difficulty: "Fácil",
    time: "10–20 min",
    cost: "€0–€30",
    tools: ["Scanner OBD-II", "App"],
    parts: [],
    safety: ["Motor desligado ao conectar.", "Evitar conduzir com falhas graves."],
    steps: [
      "Localizar porta, conectar scanner, ligar ignição.",
      "Ler DTCs e freeze-frame no app.",
      "Pesquisar causas e apenas apagar após reparo.",
    ],
    tips: ["Atenção a P0300, P0171, P0420."],
    shops: {
      budget: [{ name: "Scanner básico BT", url: "#" }],
      standard: [{ name: "Scanner multi-marca", url: "#" }],
      premium: [{ name: "Scanner profissional", url: "#" }],
    },
  },
];

const OBD_GLOSSARY = [
  { code: "P0300", desc: "Falha de ignição aleatória" },
  { code: "P0171", desc: "Mistura pobre (banco 1)" },
  { code: "P0420", desc: "Eficiência baixa do catalisador" },
  { code: "P0113", desc: "Sensor IAT – entrada alta" },
  { code: "P0128", desc: "Termóstato abaixo do esperado" },
];

// --------------------------- IA (demo local) ---------------------------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function aiCallLLM(prompt) {
  // Demo sem backend (mock local)
  await sleep(400);
  const p = (prompt||"").toLowerCase();
  const out = [];
  if (p.includes("check") || /p0\d{3}/.test(p)) out.push({ title:"Ler códigos OBD-II", confidence:0.93, notes:"Luz acesa: começar pelo scanner.", relatedServiceIds:["obd-codes"] });
  if (p.includes("nao liga") || p.includes("não liga") || p.includes("clique")) out.push({ title:"Verificar bateria/conexões", confidence:0.8, notes:"Arranque fraco ou clique.", relatedServiceIds:["battery"] });
  if (!out.length) out.push({ title:"Inspeção geral + OBD", confidence:0.5, notes:"Sem padrão claro: siga checklist.", relatedServiceIds:["obd-codes","air-filter"] });
  return out;
}

async function aiAnalyzeImage(file) {
  if (!file) return null;
  await sleep(300);
  return { finding: "Possível fuga de óleo (zona inferior).", relatedServiceIds:["oil-change"] };
}

async function aiAnalyzeAudio(file) {
  if (!file) return null;
  await sleep(300);
  return { finding: "Rangido compatível com pastilhas gastas.", relatedServiceIds:["brake-pads"] };
}

// --------------------------- Heurística local ---------------------------
function inferIssuesLocal({ symptom, smells, sounds, warningLight, starts, leaks }) {
  const suggestions = [];
  const add = (title, confidence, notes, relatedServiceIds = []) => suggestions.push({ title, confidence, notes, relatedServiceIds });
  const s = (symptom || "").toLowerCase();
  if ((warningLight||"").toLowerCase().includes("check") || /p0\d{3}/i.test(s)) add("Ler códigos OBD-II", 0.95, "Luz acesa: comece pelo scanner.", ["obd-codes"]);
  if (/bat(er)?ia|no crank|clique/i.test(s) || starts === "nao") add("Bateria/conexões", 0.8, "Verifique tensão e terminais.", ["battery"]);
  if (/trav(a|ão)|chillido|rangido/i.test(s) || sounds === "rangido-travao") add("Pastilhas gastas", 0.85, "Rangido ao travar.", ["brake-pads"]);
  if (/óleo|oleo|mancha marrom/i.test(s) || leaks === "oleo") add("Vazamento de óleo", 0.7, "Inspecione bujão/filtro.", ["oil-change"]);
  if (/engasga|falha|acelera mal/i.test(s)) add("Velas/filtro ar", 0.6, "Verifique velas e filtro.", ["spark-plugs","air-filter"]);
  if (smells === "ovos-podres") add("Catalisador/mistura", 0.5, "Cheiro a enxofre.", ["obd-codes"]);
  if (!suggestions.length) add("Inspeção geral + OBD", 0.4, "Sem padrão claro.", ["obd-codes","air-filter"]);
  return suggestions.sort((a,b)=>b.confidence-a.confidence).slice(0,4);
}

// --------------------------- UI helpers ---------------------------
function Badge({ children }) { return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 mr-2">{children}</span>; }
function Section({ title, children, subtitle }) {
  return (
    <section className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-xl font-bold">{title}</h3>
      {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}
function Modal({ open, onClose, children, title }) { if (!open) return null; return (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl">
      <div className="p-4 border-b flex items-center justify-between">
        <h4 className="font-bold">{title}</h4>
        <button className="px-3 py-1 text-sm border rounded" onClick={onClose}>Fechar</button>
      </div>
      <div className="p-6">{children}</div>
    </div>
  </div>
); }

function ServiceCard({ svc, onOpen }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 hover:shadow-md transition cursor-pointer" onClick={() => onOpen(svc)}>
      <div className="flex items-start justify-between">
        <h4 className="font-semibold text-gray-900">{svc.title}</h4>
        <div className="text-right">
          <Badge>{svc.difficulty}</Badge>
          <Badge>{svc.time}</Badge>
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-2">Custo típico: {svc.cost}</p>
      <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-500">
        {svc.tools.slice(0, 3).map((t) => <span key={t} className="px-2 py-1 bg-gray-100 rounded-full">{t}</span>)}
        {svc.tools.length > 3 && <span className="px-2 py-1 bg-gray-100 rounded-full">+{svc.tools.length - 3} ferramentas</span>}
      </div>
    </div>
  );
}

function Checklist({ items }) {
  const [checked, setChecked] = React.useState(Array(items.length).fill(false));
  React.useEffect(() => setChecked(Array(items.length).fill(false)), [items.length];
  return (
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3">
          <input type="checkbox" className="mt-1 h-4 w-4" checked={checked[i]} onChange={() => setChecked((c) => c.map((v, idx) => (idx === i ? !v : v)))} />
          <span className="text-sm text-gray-800">{it}</span>
        </li>
      ))}
    </ul>
  );
}

// --------------------------- App (Static) ---------------------------
function App() {
  const [lang, setLang] = useState("pt");
  const t = (k) => (DICT[lang]||DICT.pt)[k] || k;

  const [tab, setTab] = useState("diagnostico");
  const [svcOpen, setSvcOpen] = useState(null);
  const [form, setForm] = useState({ symptom: "", smells: "", sounds: "", warningLight: "", starts: "sim", leaks: "" });
  const [img, setImg] = useState(null);
  const [audio, setAudio] = useState(null);
  const [ai, setAI] = useState([]);
  const [aiExtra, setAIExtra] = useState([]);
  const [user, setUser] = useState({ email: "", name: "" }); // mock simples

  const [vehicle, setVehicle] = useState({ vin: "", data: null });

  const servicesById = useMemo(() => Object.fromEntries(SERVICES.map((s) => [s.id, s])), []);
  useEffect(() => { setAI(inferIssuesLocal(form)); }, [form]);

  async function runAI() {
    const base = await aiCallLLM([form.symptom, form.sounds, form.smells, form.warningLight, form.starts, form.leaks].filter(Boolean).join(" | "));
    const extra = [];
    const imgRes = await aiAnalyzeImage(img); if (imgRes) extra.push(imgRes);
    const audRes = await aiAnalyzeAudio(audio); if (audRes) extra.push(audRes);
    setAIExtra(extra);
    setAI(base);
  }

  function decodeVinMock(vin) {
    if (!vin || vin.length < 11) return null;
    return { vin, make: "MarcaX", model: "ModeloY", year: 2016, engine: "1.6 TDI", oilSpec: "5W-30 ACEA C3", sparkPlug: "Iridium, 0.8mm", torqueDrain: "30 Nm" };
  }

  function Tabs({ t, tab, setTab }) {
    const items = [
      ["diagnostico", t('diagFlow')],
      ["servicos", t('services')],
      ["biblioteca", t('library')],
      ["custos", t('costs')],
      ["recursos", t('resources')],
      ["seguranca", t('safety')],
      ["vin", t('vin')],
      ["conta", t('account')],
    ];
    return (
      <div className="flex flex-wrap gap-2">
        {items.map(([key, label]) => (
          <button key={key} className={`px-3 py-1 rounded ${tab===key?'bg-indigo-600 text-white':'hover:bg-gray-100'}`} onClick={()=>setTab(key)}>{label}</button>
        ))}
      </div>
    );
  }

  function AuthInline({ t, onLogin }) {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    return (
      <div className="flex items-center gap-2">
        <input className="p-1 border rounded text-sm" placeholder={t('name')} value={name} onChange={(e)=>setName(e.target.value)} />
        <input className="p-1 border rounded text-sm" placeholder={t('email')} value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="p-1 border rounded text-sm" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="px-3 py-1 rounded bg-indigo-600 text-white text-sm" onClick={()=>onLogin({ email, name, password })}>{t('login')}</button>
      </div>
    );
  }

  function Estimator({ t }) {
    const [selected, setSelected] = useState([]);
    const toggle = (svc) => setSelected((s) => (s.includes(svc) ? s.filter((x) => x !== svc) : [...s, svc]));
    const savings = selected.length ? selected.reduce((acc, x) => acc + estimateSaving(x), 0) : 0;
    const revenue = selected.length ? selected.reduce((acc, x) => acc + estimateRevenue(x), 0) : 0;
    return (
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-4">
          <h4 className="font-semibold">{t('selectServices')}</h4>
          <div className="grid sm:grid-cols-2 gap-3 mt-3">
            {SERVICES.map((s) => (
              <label key={s.id} className={`p-3 border rounded-lg cursor-pointer ${selected.includes(s) ? 'bg-indigo-50 border-indigo-200' : ''}`}>
                <input type="checkbox" className="mr-2" checked={selected.includes(s)} onChange={()=>toggle(s)} />
                <span className="text-sm">{s.title}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <h4 className="font-semibold">{t('results')}</h4>
          <div className="mt-3 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-gray-50">
              <p className="text-xs text-gray-500">{t('estSavings')}</p>
              <p className="text-2xl font-bold">€ {savings}</p>
            </div>
            <div className="p-4 rounded-lg bg-gray-50">
              <p className="text-xs text-gray-500">{t('estRevenue')}</p>
              <p className="text-2xl font-bold">€ {revenue}</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-3">Estimativas simplificadas. Ajuste conforme mercado.</p>
        </div>
      </div>
    );
  }

  function WorkOrder({ t, services }) {
    const [selected, setSelected] = useState([]);
    const [form, setForm] = useState({ customer: "", phone: "", plate: "", notes: "", vin: "" });
    const toggle = (svc) => setSelected((s) => (s.includes(svc) ? s.filter((x) => x !== svc) : [...s, svc]));
    const total = selected.reduce((acc, s) => acc + estimateRevenue(s), 0);
    function saveOS() { alert("Esta é a edição estática: exporte em PDF via imprimir."); }
    return (
      <section className="max-w-7xl mx-auto px-4 mt-8 bg-white rounded-2xl shadow p-6 print:shadow-none">
        <h3 className="text-xl font-bold mb-2">{t('createOS')}</h3>
        <div className="grid md:grid-cols-4 gap-3">
          <input className="p-2 border rounded" placeholder={t('customer')} value={form.customer} onChange={(e)=>setForm({...form, customer:e.target.value})} />
          <input className="p-2 border rounded" placeholder={t('phone')} value={form.phone} onChange={(e)=>setForm({...form, phone:e.target.value})} />
          <input className="p-2 border rounded" placeholder={t('licensePlate')} value={form.plate} onChange={(e)=>setForm({...form, plate:e.target.value})} />
          <input className="p-2 border rounded" placeholder={t('vin')} value={form.vin} onChange={(e)=>setForm({...form, vin:e.target.value})} />
          <textarea className="p-2 border rounded md:col-span-4" rows={3} placeholder={t('notes')} value={form.notes} onChange={(e)=>setForm({...form, notes:e.target.value})} />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
          {services.map((s) => (
            <label key={s.id} className={`p-3 border rounded-lg cursor-pointer ${selected.includes(s) ? 'bg-indigo-50 border-indigo-200' : ''}`}>
              <input type="checkbox" className="mr-2" checked={selected.includes(s)} onChange={()=>toggle(s)} />
              <span className="text-sm">{s.title}</span>
            </label>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg"><strong>Total:</strong> € {total}</p>
          <div className="flex gap-2">
            <button className="px-3 py-2 rounded border" onClick={()=>window.print()}>{t('print')}</button>
            <button className="px-3 py-2 rounded bg-indigo-600 text-white" onClick={saveOS}>{t('generate')}</button>
          </div>
        </div>
      </section>
    );
  }

  const servicesById = Object.fromEntries(SERVICES.map((s) => [s.id, s]));

  function estimateSaving(svc) { const map = { "Fácil": 40, "Médio": 120, "Difícil": 250 }; return map[svc.difficulty] || 100; }
  function estimateRevenue(svc) { const map = { "Fácil": 60, "Médio": 180, "Difícil": 350 }; return map[svc.difficulty] || 150; }

  function completeService(id) { alert(`Concluído: ${servicesById[id]?.title || id}`); }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white text-gray-900">
      <header className="sticky top-0 bg-white/80 backdrop-blur border-b z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-indigo-600" />
            <h1 className="text-lg font-extrabold">{t('appTitle')} <span className="font-normal text-gray-500">ESTÁTICA</span></h1>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <select className="border rounded px-2 py-1" value={lang} onChange={(e)=>setLang(e.target.value)}>
              <option value="pt">PT</option>
            </select>
            <span className="text-gray-400">•</span>
            {user?.email ? (
              <>
                <span className="hidden sm:inline">{user.name||user.email}</span>
                <button className="px-3 py-1 rounded bg-gray-100" onClick={()=>setUser({ email: "", name: "" })}>{t('logout')}</button>
              </>
            ) : (
              <AuthInline t={t} onLogin={(u)=>setUser({ email: u.email, name: u.name })} />
            )}
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Aprenda a <span className="text-indigo-600">executar</span> manutenção e reparos no seu automóvel</h2>
          <p className="mt-3 text-gray-600">Diagnóstico (demo) com texto/foto/áudio, passos detalhados e recursos para poupar dinheiro ou iniciar o seu negócio.</p>
          <div className="mt-5 flex gap-3 flex-wrap">
            <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white" onClick={() => setTab('diagnostico')}>{t('startDiag')}</button>
            <button className="px-4 py-2 rounded-lg border" onClick={() => setTab('servicos')}>{t('viewServices')}</button>
            <button className="px-4 py-2 rounded-lg border" onClick={() => setTab('vin')}>VIN</button>
            <button className="px-4 py-2 rounded-lg border" onClick={() => setTab('conta')}>{t('account')}</button>
          </div>
          <div className="mt-4 text-sm text-gray-500">Edição estática • Sem servidor • Print-friendly</div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="font-semibold">{t('iaSuggests')}</h3>
          <div className="grid sm:grid-cols-2 gap-3 mt-3">
            <input className="p-2 border rounded" placeholder={`${t('symptom')} (ex.: carro não pega)`} value={form.symptom} onChange={(e)=>setForm((f)=>({...f, symptom:e.target.value}))} />
            <select className="p-2 border rounded" value={form.sounds} onChange={(e)=>setForm((f)=>({...f, sounds:e.target.value}))}>
              <option value="">{t('sound')}</option>
              <option value="rangido-travao">Rangido ao travar</option>
              <option value="clique-partida">Clique na partida</option>
              <option value="batida">Batida metálica</option>
            </select>
            <select className="p-2 border rounded" value={form.smells} onChange={(e)=>setForm((f)=>({...f, smells:e.target.value}))}>
              <option value="">{t('smell')}</option>
              <option value="ovos-podres">Ovos podres</option>
              <option value="combustivel">Combustível</option>
              <option value="queimado">Queimado</option>
            </select>
            <input className="p-2 border rounded" placeholder={`${t('dashLight')} (ex.: Check Engine)`} value={form.warningLight} onChange={(e)=>setForm((f)=>({...f, warningLight:e.target.value}))} />
            <select className="p-2 border rounded" value={form.starts} onChange={(e)=>setForm((f)=>({...f, starts:e.target.value}))}>
              <option value="sim">{t('yes')}</option>
              <option value="nao">{t('no')}</option>
            </select>
            <select className="p-2 border rounded" value={form.leaks} onChange={(e)=>setForm((f)=>({...f, leaks:e.target.value}))}>
              <option value="">{t('leaks')}</option>
              <option value="oleo">Óleo</option>
              <option value="refrigerante">Refrigerante</option>
              <option value="combustivel">Combustível</option>
            </select>
            <div className="sm:col-span-2 grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-600">{t('uploadImg')}</label>
                <input type="file" accept="image/*" className="block w-full border rounded p-2" onChange={(e)=>setImg(e.target.files?.[0]||null)} />
                {img && <img alt="preview" src={URL.createObjectURL(img)} className="mt-2 h-24 w-24 object-cover rounded" />}
              </div>
              <div>
                <label className="text-xs text-gray-600">{t('uploadAudio')}</label>
                <input type="file" accept="audio/*" className="block w-full border rounded p-2" onChange={(e)=>setAudio(e.target.files?.[0]||null)} />
                {audio && <audio controls className="mt-2 w-full"><source src={URL.createObjectURL(audio)} /></audio>}
              </div>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <button className="px-4 py-2 rounded bg-indigo-600 text-white" onClick={runAI}>{t('runAI')}</button>
          </div>
          <div className="mt-4">
            <ul className="mt-2 space-y-2">
              {[...ai].map((sug, i) => (
                <li key={i} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{sug.title}</p>
                      <p className="text-xs text-gray-600">{sug.notes}</p>
                    </div>
                    <span className="text-xs text-gray-500">{t('confidence')} ~ {(sug.confidence*100).toFixed(0)}%</span>
                  </div>
                  {sug.relatedServiceIds?.length>0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {sug.relatedServiceIds.map((id) => (
                        <button key={id} className="text-xs px-2 py-1 rounded bg-indigo-50 text-indigo-700" onClick={()=>{ setTab('servicos'); setSvcOpen(servicesById[id]); }}>
                          {t('open')}: {servicesById[id]?.title || id}
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              ))}
              {aiExtra.map((ex, i) => (
                <li key={`ex-${i}`} className="p-3 border rounded-lg bg-green-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{ex.finding}</p>
                    </div>
                  </div>
                  {ex.relatedServiceIds?.length>0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {ex.relatedServiceIds.map((id) => (
                        <button key={id} className="text-xs px-2 py-1 rounded bg-green-100 text-green-800" onClick={()=>{ setTab('servicos'); setSvcOpen(servicesById[id]); }}>
                          {t('open')}: {servicesById[id]?.title || id}
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 pb-16 grid gap-6">
        <Tabs t={t} tab={tab} setTab={setTab} />

        {tab === "diagnostico" && (
          <Section title={t('diagFlow')} subtitle="Siga esta ordem para reduzir tempo e custo.">
            <ol className="list-decimal ml-5 space-y-2 text-sm text-gray-800">
              <li>Leitura de sintomas (contexto, temperatura, carga).</li>
              <li>Inspeção visual (fluidos, mangueiras, conectores).</li>
              <li>Leitura OBD-II (DTCs, freeze-frame, dados rápidos).</li>
              <li>Reprodução do problema com segurança.</li>
              <li>Testes específicos (elétrica, combustível, ar, escape).</li>
              <li>Plano de ação e execução do serviço.</li>
              <li>Validação final e manutenção preventiva.</li>
            </ol>
          </Section>
        )}

        {tab === "servicos" && (
          <Section title={t('services')} subtitle="Clique para abrir detalhes e e‑commerce.">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICES.map((svc) => (
                <ServiceCard key={svc.id} svc={svc} onOpen={setSvcOpen} />
              ))}
            </div>
          </Section>
        )}

        {tab === "biblioteca" && (
          <div className="grid lg:grid-cols-3 gap-6">
            <Section title="Glossário OBD-II (Exemplos)">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500"><th className="py-2">Código</th><th className="py-2">Descrição</th></tr>
                </thead>
                <tbody>
                  {OBD_GLOSSARY.map((g) => (
                    <tr key={g.code} className="border-t"><td className="py-2 font-mono">{g.code}</td><td className="py-2">{g.desc}</td></tr>
                  ))}
                </tbody>
              </table>
            </Section>
            <Section title="Guia Rápido: Scanner OBD-II">
              <Checklist items={["Localizar porta.","Conectar scanner e ligar ignição.","Ler DTCs e freeze-frame.","Guardar relatório.","Apagar após reparo e testar."]} />
            </Section>
            <Section title="Kit Essencial de Ferramentas">
              <ul className="text-sm list-disc ml-5 space-y-1">
                <li>Chaves/soquetes + torquímetro</li>
                <li>Macaco + cavaletes + calços</li>
                <li>Scanner OBD-II Bluetooth</li>
                <li>Multímetro</li>
                <li>EPIs e consumíveis</li>
              </ul>
            </Section>
          </div>
        )}

        {tab === "custos" && (
          <Section title={t('costs')} subtitle="Quanto pode poupar ou faturar.">
            <Estimator t={t} />
          </Section>
        )}

        {tab === "recursos" && (
          <Section title={t('resources')} subtitle="Materiais para aprofundar e profissionalizar.">
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>Manuais de serviço OEM</li>
              <li>Boletins Técnicos (TSB)</li>
              <li>Cursos de elétrica e OBD-II</li>
              <li>Normas de torque e segurança</li>
              <li>Guia de reciclagem (óleo/baterias/pastilhas)</li>
            </ul>
          </Section>
        )}

        {tab === "seguranca" && (
          <Section title={t('safety')} subtitle="Procedimentos obrigatórios.">
            <Checklist items={["Chão plano, travão de mão, calços.","Usar cavaletes.","Desligar bateria em elétrica.","EPIs.","Ventilação adequada.","Torque conforme manual."]} />
          </Section>
        )}

        {tab === "vin" && (
          <Section title={t('vinDecoder')} subtitle="Preencha e guarde os dados do veículo.">
            <div className="grid sm:grid-cols-2 gap-3">
              <input className="p-2 border rounded" placeholder="VIN (17 caracteres)" value={vehicle.vin} onChange={(e)=>setVehicle((v)=>({...v, vin:e.target.value}))} />
              <button className="px-4 py-2 rounded bg-indigo-600 text-white" onClick={()=>setVehicle((v)=>({ ...v, data: decodeVinMock(v.vin)}))}>{t('decode')}</button>
            </div>
            {vehicle.data && (
              <div className="mt-4 grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded">
                  <p className="text-sm"><strong>{t('vehicle')}:</strong> {vehicle.data.year} {vehicle.data.make} {vehicle.data.model}</p>
                  <p className="text-sm">Motor: {vehicle.data.engine}</p>
                  <p className="text-sm">Óleo: {vehicle.data.oilSpec}</p>
                  <p className="text-sm">Vela: {vehicle.data.sparkPlug}</p>
                  <p className="text-sm">Torque bujão óleo: {vehicle.data.torqueDrain}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded">
                  <p className="text-xs text-gray-600">Sugestão: ligar a base OEM para dados completos (torques, intervalos, esquemas).</p>
                </div>
              </div>
            )}
          </Section>
        )}

        {tab === "conta" && (
          <Section title={t('account')} subtitle="Guarde progresso e preferências (demo offline).">
            <div className="grid sm:grid-cols-3 gap-3">
              <input className="p-2 border rounded" placeholder={t('name')} value={user.name} onChange={(e)=>setUser((u)=>({...u, name:e.target.value}))} />
              <input className="p-2 border rounded" placeholder={t('email')} value={user.email} onChange={(e)=>setUser((u)=>({...u, email:e.target.value}))} />
              <button className="px-4 py-2 rounded bg-indigo-600 text-white" onClick={()=>alert('Dados guardados localmente (demo).')}>{t('save')}</button>
            </div>
          </Section>
        )}
      </main>

      <Modal open={!!svcOpen} onClose={() => setSvcOpen(null)} title={svcOpen?.title}>
        {svcOpen && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 text-sm">
              <Badge>Dificuldade: {svcOpen.difficulty}</Badge>
              <Badge>Tempo: {svcOpen.time}</Badge>
              <Badge>Custo: {svcOpen.cost}</Badge>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-semibold mb-2">Ferramentas</h5>
                <ul className="list-disc ml-5 text-sm space-y-1">{svcOpen.tools.map((t) => <li key={t}>{t}</li>)}</ul>
                {svcOpen.parts?.length>0 && <>
                  <h5 className="font-semibold mt-4 mb-2">Peças/Consumíveis</h5>
                  <ul className="list-disc ml-5 text-sm space-y-1">{svcOpen.parts.map((p) => <li key={p}>{p}</li>)}</ul>
                </>}
              </div>
              <div>
                <h5 className="font-semibold mb-2">Segurança</h5>
                <Checklist items={svcOpen.safety} />
              </div>
            </div>
            <div>
              <h5 className="font-semibold mb-2">Passos Detalhados</h5>
              <ol className="list-decimal ml-5 space-y-2 text-sm">{svcOpen.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
            </div>
            {svcOpen.tips?.length>0 && (
              <div>
                <h5 className="font-semibold mb-2">Dicas</h5>
                <ul className="list-disc ml-5 text-sm space-y-1">{svcOpen.tips.map((p, i) => <li key={i}>{p}</li>)}</ul>
              </div>
            )}
            <div className="flex gap-2 pt-2">
              <button className="px-3 py-2 rounded border" onClick={()=>window.print()}>Imprimir Guia</button>
              <button className="px-3 py-2 rounded bg-indigo-600 text-white" onClick={()=>completeService(svcOpen.id)}>Marcar como concluído</button>
            </div>
          </div>
        )}
      </Modal>

      <WorkOrder t={t} services={SERVICES} />

      <footer className="border-t py-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} AutoExec IA — Edição Estática</footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
