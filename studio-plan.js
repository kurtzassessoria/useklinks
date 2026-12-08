
/* KLINKS Studio · plano Grátis × Pro: painel, trava e etiqueta */
const ProTag = () => /*#__PURE__*/React.createElement("span", {
  className: "st-pro-tag"
}, "Pro");
function ProLock({
  s,
  feat,
  title,
  text,
  children
}) {
  if (s.pro) return children;
  return /*#__PURE__*/React.createElement("div", {
    className: "st-lockbox"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-lk-b",
    "aria-hidden": "true"
  }, children), /*#__PURE__*/React.createElement("div", {
    className: "st-lk-o"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-lk-c"
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("p", null, text), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri",
    onClick: () => s.upgrade(feat)
  }, "Liberar com o Pro \xB7 R$ 19,90/m\xEAs"))));
}
function ProNote({
  s,
  feat,
  children
}) {
  if (s.pro) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "st-free-bar",
    style: {
      marginTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Recurso Pro"), /*#__PURE__*/React.createElement("span", null, children)), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm pri",
    onClick: () => s.upgrade(feat)
  }, "Liberar"));
}
function PlanPanel({
  s
}) {
  const K = window.KStudio,
    B = window.KlinksBackend;
  const [per, setPer] = React.useState('trimestral');
  const [kurtz, setKurtz] = React.useState(false);
  const C = window.KLINKS_CHECKOUT || {},
    WA = String(window.KLINKS_SALES_WHATSAPP || '').replace(/\D/g, '');
  const P = K.PRICES[per];
  const link = kurtz && C[per + '_kurtz'] || C[per];
  const wa = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Oi! Quero o KLINKS Pro ' + P.name + ' (R$ ' + P.total + ')' + (kurtz ? ' com a montagem Kurtz (+R$ ' + K.SETUP_PRICE + ')' : '') + '. Minha página: ' + s.prettyUrl + ' · E-mail: ' + (s.user?.email || ''));
  const href = link ? link + (link.indexOf('?') < 0 ? '?' : '&') + 'utm_source=studio' : wa;
  const until = s.until ? new Date(s.until).toLocaleDateString('pt-BR') : null;
  return /*#__PURE__*/React.createElement("div", {
    className: "st-col"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, s.pro ? 'Meu plano' : 'KLINKS Pro'), /*#__PURE__*/React.createElement("div", {
    className: "st-hero-pl"
  }, s.pro ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h2", null, "Voc\xEA est\xE1 no Pro \u2713"), /*#__PURE__*/React.createElement("p", null, until ? /*#__PURE__*/React.createElement(React.Fragment, null, "Ativo at\xE9 ", /*#__PURE__*/React.createElement("b", null, until), s.daysLeft != null && s.daysLeft <= 7 ? ' · renove abaixo para não perder nada.' : '.') : 'Sem vencimento. Obrigado por fazer parte do KLINKS.', " Tudo liberado: cupom por WhatsApp, ofertas programadas, dados completos e sua marca na p\xE1gina.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h2", null, "Sua p\xE1gina j\xE1 est\xE1 no ar, de gra\xE7a."), /*#__PURE__*/React.createElement("p", null, "O Pro destrava o que traz pedido de verdade: lista de WhatsApp dos clientes, ofertas que aparecem sozinhas no dia certo e dados de quem clica. ", /*#__PURE__*/React.createElement("b", null, "R$ 19,90 por m\xEAs"), ", menos que uma pizza."))), /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, s.pro ? 'O que está liberado' : 'O que o Pro libera'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, K.PRO_FEATURES.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.id,
    className: 'st-feat' + (s.nav.feat === f.id ? ' hi' : '')
  }, /*#__PURE__*/React.createElement("span", {
    className: "st-ic",
    style: {
      background: s.pro ? 'var(--s-ok)' : undefined
    }
  }, /*#__PURE__*/React.createElement(SI, {
    n: s.pro ? 'check' : f.icon === 'data' || f.icon === 'style' || f.icon === 'share' ? 'star' : f.icon,
    size: 18,
    sw: 2
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, f.title), /*#__PURE__*/React.createElement("span", null, f.desc))))), /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, s.pro ? 'Renovar' : 'Escolha o período'), /*#__PURE__*/React.createElement("div", {
    className: "st-pl-grid"
  }, Object.entries(K.PRICES).map(([k, p]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'st-pl-opt' + (per === k ? ' on' : ''),
    onClick: () => setPer(k)
  }, k === 'trimestral' ? /*#__PURE__*/React.createElement("em", null, "Mais escolhido") : null, /*#__PURE__*/React.createElement("b", null, p.name), /*#__PURE__*/React.createElement("strong", null, "R$ ", p.total), /*#__PURE__*/React.createElement("small", null, p.per, p.eq ? ' · ' + p.eq : ''), /*#__PURE__*/React.createElement("small", {
    style: {
      color: 'var(--s-ok)',
      fontWeight: 700
    }
  }, p.save || p.sub)))), /*#__PURE__*/React.createElement("label", {
    className: "st-check",
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: kurtz,
    onChange: e => setKurtz(e.target.checked)
  }), "Quero que a Kurtz monte e configure minha p\xE1gina (+ R$ ", K.SETUP_PRICE, ", uma vez)"), /*#__PURE__*/React.createElement("a", {
    className: "st-btn pri full",
    style: {
      textDecoration: 'none'
    },
    href: href,
    target: link ? '_self' : '_blank',
    rel: "noopener"
  }, s.pro ? 'Renovar' : 'Assinar o Pro', " \xB7 ", P.name, " R$ ", P.total), /*#__PURE__*/React.createElement("p", {
    className: "st-lead",
    style: {
      fontSize: 12.5,
      marginTop: 10
    }
  }, "Pagamento seguro pela Cakto: Pix, cart\xE3o ou boleto. Sem fidelidade. Se um dia parar, sua p\xE1gina volta para o Gr\xE1tis e ", /*#__PURE__*/React.createElement("b", null, "nada \xE9 apagado"), ": ao voltar para o Pro, tudo reaparece."), /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, "Como o Pro \xE9 ativado"), /*#__PURE__*/React.createElement("div", {
    className: "st-card",
    style: {
      fontSize: 13.5,
      lineHeight: 1.6
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "st-lead",
    style: {
      margin: '0 0 10px',
      fontSize: 13
    }
  }, "\xC9 autom\xE1tico: fa\xE7a o pagamento usando o ", /*#__PURE__*/React.createElement("b", null, "mesmo e-mail da sua conta"), s.user?.email ? /*#__PURE__*/React.createElement(React.Fragment, null, " (", /*#__PURE__*/React.createElement("b", null, s.user.email), ")") : null, ". Em poucos instantes o Pro \xE9 liberado aqui, sem precisar digitar nada."), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "st-btn",
    onClick: () => s.reload()
  }, "J\xE1 paguei, atualizar")), /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, "Continua gr\xE1tis para sempre"), /*#__PURE__*/React.createElement("div", {
    className: "st-card",
    style: {
      fontSize: 13.5,
      lineHeight: 1.7,
      color: 'var(--s-mut)'
    }
  }, "P\xE1gina em useklinks.com/seunome \xB7 at\xE9 6 bot\xF5es \xB7 \u201CAberto agora\u201D e hor\xE1rios \xB7 mapa \xB7 bot\xE3o de avalia\xE7\xE3o do Google \xB7 1 oferta ativa \xB7 3 temas e 4 fontes \xB7 visitas e cliques dos \xFAltimos 7 dias \xB7 link e QR Code."));
}
Object.assign(window, {
  ProTag,
  ProLock,
  ProNote,
  PlanPanel
});
