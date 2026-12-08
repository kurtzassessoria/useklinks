
/* KLINKS Studio · área do administrador (Kurtz) */
function AdminHome({
  user,
  onOpen,
  onSignOut
}) {
  const B = window.KlinksBackend,
    K = window.KStudio;
  const [rows, setRows] = React.useState(null),
    [err, setErr] = React.useState('');
  const [q, setQ] = React.useState(''),
    [creating, setCreating] = React.useState(false),
    [copied, setCopied] = React.useState('');
  const load = () => B.engine.adminList().then(r => setRows(r || [])).catch(e => {
    setErr(e.message);
    setRows([]);
  });
  React.useEffect(() => {
    load();
  }, []);
  const list = (rows || []).filter(r => !q || (r.name + ' ' + r.slug + ' ' + (r.owner_email || '')).toLowerCase().includes(q.toLowerCase()));
  const msg = r => `Oi! A página da ${r.name || r.slug} no KLINKS está pronta 🎉\n\n👉 ${B.prettyUrl(r.slug)}\n\nPara editar fotos, ofertas e horários pelo celular, faça o primeiro acesso aqui:\n${B.prettyUrl('entrar?primeiro=1')}\n\nUse o e-mail ${r.owner_email || '[SEU E-MAIL]'} e crie sua senha. Vai chegar um e-mail do KLINKS para confirmar: é só tocar em “Confirmar meu e-mail”.`;
  const copy = r => {
    navigator.clipboard?.writeText(msg(r));
    setCopied(r.slug);
    setTimeout(() => setCopied(''), 1500);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "st-adm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-adm-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-brand img"
  }), /*#__PURE__*/React.createElement("b", null, "KLINKS"), /*#__PURE__*/React.createElement("span", {
    className: "st-lock st-pro"
  }, "ADM"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "st-adm-me"
  }, user?.email), /*#__PURE__*/React.createElement(UiToggle, null), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm",
    onClick: onSignOut
  }, "Sair")), /*#__PURE__*/React.createElement("div", {
    className: "st-col",
    style: {
      maxWidth: 820,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Clientes"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "Crie e edite a p\xE1gina de qualquer cliente sem criar login para ele. Quando estiver pronta, mande a mensagem de primeiro acesso: o cliente confirma o pr\xF3prio e-mail e a p\xE1gina passa a ser dele."), err ? /*#__PURE__*/React.createElement("div", {
    className: "st-err",
    style: {
      marginTop: 14
    }
  }, err) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 18,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 220
    }
  }, /*#__PURE__*/React.createElement(SInput, {
    value: q,
    onChange: setQ,
    placeholder: "Buscar por nome, endere\xE7o ou e-mail"
  })), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri",
    onClick: () => setCreating(!creating)
  }, creating ? 'Fechar' : '+ Novo cliente')), creating ? /*#__PURE__*/React.createElement(AdminNewClient, {
    onCreated: slug => {
      setCreating(false);
      onOpen(slug);
    }
  }) : null, /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, /*#__PURE__*/React.createElement("span", null, rows ? list.length + (list.length === 1 ? ' página' : ' páginas') : 'Carregando…')), /*#__PURE__*/React.createElement("div", {
    className: "st-list"
  }, list.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.slug,
    className: "st-adm-row"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("b", null, r.name || r.slug, " ", K.effPlan(r) === 'pro' ? /*#__PURE__*/React.createElement("span", {
    className: "st-lock st-pro",
    style: {
      marginLeft: 6
    }
  }, "Pro") : /*#__PURE__*/React.createElement("span", {
    className: "st-lock",
    style: {
      marginLeft: 6
    }
  }, "Gr\xE1tis")), /*#__PURE__*/React.createElement("span", null, B.prettyUrl(r.slug), " \xB7 ", r.plan_until ? /*#__PURE__*/React.createElement("em", {
    className: new Date(r.plan_until) < new Date() ? 'warn' : new Date(r.plan_until) - new Date() < 7 * 864e5 ? 'warn' : ''
  }, new Date(r.plan_until) < new Date() ? 'Vencido em ' : 'Vence ', new Date(r.plan_until).toLocaleDateString('pt-BR')) : null, r.plan_until ? ' · ' : '', r.claimed ? /*#__PURE__*/React.createElement("em", {
    className: "ok"
  }, "Dono ativo") : r.owner_email ? /*#__PURE__*/React.createElement("em", null, "Aguardando 1\xBA acesso \xB7 ", r.owner_email) : /*#__PURE__*/React.createElement("em", {
    className: "warn"
  }, "Sem e-mail do dono"))), /*#__PURE__*/React.createElement("div", {
    className: "st-adm-act"
  }, /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm pri",
    onClick: () => onOpen(r.slug)
  }, "Editar"), /*#__PURE__*/React.createElement("a", {
    className: "st-btn sm",
    style: {
      textDecoration: 'none'
    },
    href: B.liveUrl(r.slug),
    target: "_blank",
    rel: "noopener"
  }, "Ver"), /*#__PURE__*/React.createElement("a", {
    className: "st-btn sm",
    style: {
      textDecoration: 'none'
    },
    href: '/plaquinha?s=' + encodeURIComponent(r.slug),
    target: "_blank",
    rel: "noopener"
  }, "Plaquinha"), !r.claimed ? /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm",
    onClick: () => copy(r)
  }, copied === r.slug ? 'Copiado!' : 'Msg. 1º acesso') : null, /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm",
    onClick: async () => {
      const p = prompt('Renovar a assinatura de ' + (r.name || r.slug) + '.\nDigite o plano pago: mensal, trimestral ou anual', 'trimestral');
      if (p == null) return;
      const pl = p.trim().toLowerCase();
      if (!['mensal', 'trimestral', 'anual'].includes(pl)) return alert('Plano inválido.');
      try {
        const u = await B.engine.adminExtend(r.slug, pl);
        alert('Renovado até ' + new Date(u).toLocaleDateString('pt-BR') + '.');
        load();
      } catch (x) {
        alert(x.message);
      }
    }
  }, "Renovar"), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm danger",
    title: "Excluir p\xE1gina",
    onClick: async () => {
      const v = prompt('Excluir a página "' + (r.name || r.slug) + '" com todas as visitas, cliques e contatos? Não dá para desfazer.\n\nPara confirmar, digite o endereço: ' + r.slug);
      if (v == null) return;
      if (v.trim().toLowerCase() !== r.slug) return alert('Endereço diferente. Nada foi excluído.');
      try {
        await B.engine.adminDelete(r.slug);
        localStorage.removeItem('klinks_draft_' + r.slug);
        load();
      } catch (x) {
        alert(x.message);
      }
    }
  }, "Excluir"), !r.claimed ? /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm",
    onClick: async () => {
      const e = prompt('E-mail do dono (é com ele que o cliente faz o primeiro acesso):', r.owner_email || '');
      if (e == null) return;
      try {
        await B.engine.adminSetEmail(r.slug, e.trim());
        load();
      } catch (x) {
        alert(x.message);
      }
    }
  }, "E-mail") : null))), rows && !list.length ? /*#__PURE__*/React.createElement("div", {
    className: "st-card",
    style: {
      color: 'var(--s-mut)',
      fontSize: 14
    }
  }, q ? 'Nada encontrado.' : 'Nenhuma página ainda. Crie a primeira em “Novo cliente”.') : null)));
}
function AdminNewClient({
  onCreated
}) {
  const B = window.KlinksBackend,
    K = window.KStudio;
  const [name, setName] = React.useState(''),
    [slug, setSlug] = React.useState(''),
    [touched, setTouched] = React.useState(false);
  const [segment, setSegment] = React.useState('pizzaria'),
    [wa, setWa] = React.useState(''),
    [email, setEmail] = React.useState('');
  const [busy, setBusy] = React.useState(false),
    [err, setErr] = React.useState(''),
    [plan, setPlan] = React.useState('free');
  const check = useSlugCheck(slug);
  React.useEffect(() => {
    if (!touched) setSlug(B.slugify(name));
  }, [name]);
  const go = async e => {
    e.preventDefault();
    setErr('');
    if (!name.trim()) return setErr('Digite o nome do restaurante.');
    if (check.state !== 'ok') return setErr(check.msg || 'Escolha um endereço disponível.');
    if (email && !/^\S+@\S+\.\S+$/.test(email.trim())) return setErr('E-mail inválido.');
    setBusy(true);
    try {
      await B.engine.adminCreate(slug, email.trim().toLowerCase(), K.buildConfig({
        name: name.trim(),
        slug,
        segment,
        whatsapp: wa
      }));
      if (plan === 'free') await B.engine.adminSetPlan(slug, 'free');else if (plan) await B.engine.adminExtend(slug, plan);
      onCreated(slug);
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };
  return /*#__PURE__*/React.createElement("form", {
    className: "st-card",
    style: {
      marginTop: 14
    },
    onSubmit: go
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      fontSize: 16
    }
  }, "Novo cliente"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead",
    style: {
      margin: '4px 0 16px'
    }
  }, "Nenhum e-mail \xE9 enviado agora. O cliente s\xF3 recebe a confirma\xE7\xE3o quando fizer o primeiro acesso."), err ? /*#__PURE__*/React.createElement("div", {
    className: "st-err"
  }, err) : null, /*#__PURE__*/React.createElement(SField, {
    label: "Nome do restaurante"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: name,
    onChange: setName,
    placeholder: "Ex.: Dom Gourmet",
    maxLength: 40
  })), /*#__PURE__*/React.createElement(SlugField, {
    slug: slug,
    setSlug: v => {
      setTouched(true);
      setSlug(v);
    },
    check: check
  }), /*#__PURE__*/React.createElement(SegmentPick, {
    value: segment,
    onChange: setSegment
  }), /*#__PURE__*/React.createElement("div", {
    className: "st-two"
  }, /*#__PURE__*/React.createElement(SField, {
    label: "WhatsApp do restaurante"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-pre"
  }, /*#__PURE__*/React.createElement("span", null, "+55"), /*#__PURE__*/React.createElement(SInput, {
    value: wa,
    onChange: v => setWa(v.replace(/\D/g, '')),
    inputMode: "numeric",
    placeholder: "47912345678"
  }))), /*#__PURE__*/React.createElement(SField, {
    label: "E-mail do dono",
    hint: "Pode deixar para depois."
  }, /*#__PURE__*/React.createElement(SInput, {
    type: "email",
    value: email,
    onChange: setEmail,
    placeholder: "dono@restaurante.com"
  }))), /*#__PURE__*/React.createElement(SField, {
    label: "Plano pago",
    hint: "\u201CGr\xE1tis\u201D cria no plano gratuito. \u201CCortesia Pro\u201D n\xE3o vence (clientes da Kurtz)."
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-chips"
  }, [['free', 'Grátis'], ['mensal', 'Mensal'], ['trimestral', 'Trimestral'], ['anual', 'Anual'], ['', 'Cortesia Pro']].map(([v, l]) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: l,
    className: 'st-chip' + (plan === v ? ' on' : ''),
    onClick: () => setPlan(v)
  }, l)))), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri full",
    disabled: busy || check.state === 'checking'
  }, busy ? 'Criando…' : 'Criar e começar a editar'));
}
Object.assign(window, {
  AdminHome,
  AdminNewClient
});
