import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, Check, ShoppingBag, Monitor, CalendarDays, GraduationCap, BarChart3, MessageCircle, Code2, ShieldCheck, Zap, ChevronRight, Mail, Phone, MapPin } from 'lucide-react';
import './styles.css';

const WHATSAPP = 'https://wa.me/244900000000?text=' + encodeURIComponent('Olá, GaraServiços! Gostaria de pedir um orçamento.');
const services = [
  { icon: ShoppingBag, n: '01', title: 'Lojas online', desc: 'Venda os seus produtos todos os dias com uma loja digital simples, rápida e preparada para crescer.' },
  { icon: Monitor, n: '02', title: 'Sites empresariais', desc: 'Apresente a sua empresa com uma presença profissional, moderna e adaptada ao telemóvel.' },
  { icon: BarChart3, n: '03', title: 'Sistemas de gestão', desc: 'Organize clientes, vendas, stock e operações num só lugar, com mais controlo do seu negócio.' },
  { icon: CalendarDays, n: '04', title: 'Reservas e marcações', desc: 'Receba marcações, acompanhe horários e facilite o atendimento aos seus clientes.' },
  { icon: GraduationCap, n: '05', title: 'Plataformas escolares', desc: 'Soluções digitais para aproximar escolas, alunos, encarregados e professores.' },
  { icon: Code2, n: '06', title: 'Soluções personalizadas', desc: 'Tem uma ideia diferente? Desenvolvemos uma plataforma à medida dos seus objetivos.' },
];
const steps = [
  ['01', 'Conte-nos a sua ideia', 'Explique o que a sua empresa precisa e o resultado que pretende alcançar.'],
  ['02', 'Receba uma proposta', 'Analisamos o projeto e apresentamos uma solução, prazo e orçamento claros.'],
  ['03', 'Acompanhe a criação', 'Trabalhamos consigo para construir e aperfeiçoar a plataforma.'],
  ['04', 'Lance e cresça', 'Publicamos a solução e ajudamos a manter o seu negócio em evolução.'],
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', company: '', service: 'Loja online', details: '' });
  const [sent, setSent] = React.useState(false);
  const submit = (e) => {
    e.preventDefault();
    const msg = 'Olá, GaraServiços!\nNome: ' + form.name + '\nEmpresa: ' + form.company + '\nServiço: ' + form.service + '\nProjeto: ' + form.details;
    window.open('https://wa.me/244900000000?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    setSent(true);
  };
  const closeMenu = () => setMenuOpen(false);
  return <>
    <header className="topbar">
      <a className="brand" href="#inicio" onClick={closeMenu}><span className="brand-mark">G<span>.</span></span><span className="brand-name">GARA<span>SERVIÇOS</span></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#servicos" onClick={closeMenu}>Serviços</a><a href="#processo" onClick={closeMenu}>Como trabalhamos</a><a href="#sobre" onClick={closeMenu}>Sobre nós</a><a href="#contactos" onClick={closeMenu}>Contactos</a>
        <a className="nav-cta" href="#orcamento" onClick={closeMenu}>Pedir orçamento <ArrowUpRight size={16}/></a>
      </nav>
      <button className="menu-toggle" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <main>
      <section className="hero" id="inicio">
        <div className="hero-grid"></div><div className="hero-content">
          <div className="eyebrow"><span className="pulse"></span> TECNOLOGIA FEITA PARA NEGÓCIOS REAIS</div>
          <h1>O seu negócio<br/>merece <em>ir mais</em><br/><span>longe.</span></h1>
          <p className="hero-copy">Criamos plataformas digitais que simplificam o seu trabalho, aproximam os seus clientes e abrem novas oportunidades para a sua empresa.</p>
          <div className="hero-actions"><a className="btn btn-primary" href="#orcamento">Vamos construir juntos <ArrowUpRight size={18}/></a><a className="text-link" href="#servicos">Explorar serviços <ChevronRight size={16}/></a></div>
          <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={18}/></div><span>Soluções pensadas para empresas em Angola<br/><b>e prontas para crescer com o mundo.</b></span></div>
        </div>
        <div className="hero-art" aria-label="Símbolo gráfico da GaraServiços"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-g">G<span>.</span></div><div className="art-tag tag-top"><Zap size={14}/> IDEIAS EM MOVIMENTO</div><div className="art-tag tag-bottom">DIGITAL <b>•</b> NEGÓCIOS <b>•</b> FUTURO</div><div className="art-dot dot-one"></div><div className="art-dot dot-two"></div></div>
        <div className="hero-bottom"><span>01 / 04</span><span className="scroll-line"></span><span>DESLIZE PARA DESCOBRIR</span></div>
      </section>
      <section className="ticker"><div>ESTRATÉGIA <i>✳</i> DESIGN <i>✳</i> TECNOLOGIA <i>✳</i> CRESCIMENTO <i>✳</i> ESTRATÉGIA <i>✳</i> DESIGN <i>✳</i> TECNOLOGIA <i>✳</i> CRESCIMENTO <i>✳</i></div></section>
      <section className="section services" id="servicos">
        <div className="section-head"><div><div className="eyebrow">O QUE FAZEMOS <span>— 01</span></div><h2>Ferramentas digitais.<br/><em>Resultados reais.</em></h2></div><p>Da primeira ideia à plataforma pronta, criamos tecnologia útil para resolver desafios concretos das empresas.</p></div>
        <div className="service-grid">{services.map(({icon: Icon,n,title,desc}) => <article className="service-card" key={n}><div className="service-top"><span>{n}</span><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p><a href="#orcamento" aria-label={'Pedir orçamento para '+title}>Falar sobre este serviço <ArrowUpRight size={15}/></a></article>)}</div>
      </section>
      <section className="statement" id="sobre"><div className="statement-mark">G<span>.</span></div><div className="statement-content"><div className="eyebrow">A NOSSA MISSÃO <span>— 02</span></div><h2>Não entregamos<br/>apenas tecnologia.<br/><em>Criamos possibilidades.</em></h2><p>A GaraServiços nasceu para tornar as soluções digitais mais acessíveis às empresas. Acreditamos que cada negócio tem potencial para crescer quando encontra as ferramentas certas.</p><a className="text-link light-link" href="#orcamento">Conte-nos o seu desafio <ArrowUpRight size={16}/></a></div><div className="statement-index">ANGOLA → MUNDO</div></section>
      <section className="section process" id="processo"><div className="section-head"><div><div className="eyebrow">DO PRIMEIRO CONTACTO AO LANÇAMENTO <span>— 03</span></div><h2>Simples. Claro.<br/><em>Feito consigo.</em></h2></div><p>Um processo transparente para transformar a sua necessidade numa solução digital funcional.</p></div><div className="steps">{steps.map(([n,t,d])=><div className="step" key={n}><span className="step-no">{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight className="step-arrow" size={20}/></div>)}</div></section>
      <section className="quote-section" id="orcamento"><div className="quote-copy"><div className="eyebrow">VAMOS COMEÇAR <span>— 04</span></div><h2>A sua próxima<br/>grande ideia<br/><em>começa aqui.</em></h2><p>Partilhe connosco o que precisa. Vamos encontrar a solução certa para o seu negócio.</p><div className="contact-note"><MessageCircle size={18}/><span>Resposta inicial pelo WhatsApp<br/><b>Atendimento personalizado</b></span></div></div><form className="quote-form" onSubmit={submit}><div className="form-title">PEDIR UM ORÇAMENTO <span>↗</span></div><label>O seu nome<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Como se chama?"/></label><label>Nome da empresa <small>(opcional)</small><input value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="Nome do negócio"/></label><label>Que solução procura?<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>{['Loja online','Site empresarial','Sistema de gestão','Reservas e marcações','Plataforma escolar','Solução personalizada','Ainda não sei'].map(x=><option key={x}>{x}</option>)}</select></label><label>Conte-nos um pouco sobre o projeto<textarea rows="3" value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="O que gostaria de criar?"/></label><button className="btn btn-primary form-submit" type="submit">Enviar pedido pelo WhatsApp <ArrowUpRight size={18}/></button>{sent && <p className="form-feedback">O WhatsApp foi aberto. Termine o envio da sua mensagem por lá.</p>}<p className="form-privacy"><ShieldCheck size={13}/> Os seus dados serão usados apenas para responder ao pedido.</p></form></section>
    </main>
    <footer id="contactos"><div className="footer-main"><a className="brand footer-brand" href="#inicio"><span className="brand-mark">G<span>.</span></span><span className="brand-name">GARA<span>SERVIÇOS</span></span></a><p>Tecnologia que transforma negócios.</p><a className="footer-wa" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Falar pelo WhatsApp <ArrowUpRight size={15}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} GaraServiços. Todos os direitos reservados.</span><span>FEITO PARA IR MAIS LONGE <b>✳</b></span><span><MapPin size={13}/> Angola</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);