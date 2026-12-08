
/* KLINKS Studio · cadastro, login e criação da página */
function useSlugCheck(slug) {
  const B = window.KlinksBackend;
  const [st, setSt] = React.useState({
    state: 'idle'
  });
  React.useEffect(() => {
    if (!slug) {
      setSt({
        state: 'idle'
      });
      return;
    }
    if (!B.validSlug(slug)) {
      setSt({
        state: 'bad',
        msg: slug.length < 3 ? 'Mínimo de 3 letras.' : 'Esse endereço é reservado ou inválido.'
      });
      return;
    }
    setSt({
      state: 'checking'
    });
    let on = true;
    const t = setTimeout(() => B.engine.slugAvailable(slug).then(ok => on && setSt(ok ? {
      state: 'ok'
    } : {
      state: 'taken',
      msg: 'Já existe uma página com esse endereço.'
    })).catch(e => on && setSt({
      state: 'bad',
      msg: e.message
    })), 350);
    return () => {
      on = false;
      clearTimeout(t);
    };
  }, [slug]);
  return st;
}
function SlugField({
  slug,
  setSlug,
  check
}) {
  const B = window.KlinksBackend;
  const base = B.prettyUrl('').replace(/\/$/, '');
  const color = check.state === 'ok' ? 'var(--s-ok)' : check.state === 'taken' || check.state === 'bad' ? '#ff8a80' : 'var(--s-mut)';
  return /*#__PURE__*/React.createElement(SField, {
    label: "Endere\xE7o da sua p\xE1gina",
    hint: /*#__PURE__*/React.createElement("span", {
      style: {
        color
      }
    }, check.state === 'ok' ? '✓ Disponível' : check.state === 'checking' ? 'Verificando…' : check.msg || 'Só letras, números e hífen.')
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-pre"
  }, /*#__PURE__*/React.createElement("span", null, base + '/'), /*#__PURE__*/React.createElement(SInput, {
    value: slug,
    onChange: v => setSlug(B.slugify(v)),
    autoCapitalize: "none",
    autoCorrect: "off",
    spellCheck: "false"
  })));
}
function SegmentPick({
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement(SField, {
    label: "Tipo de neg\xF3cio",
    hint: "J\xE1 montamos a p\xE1gina com tema, oferta e bot\xF5es certos para o seu tipo."
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-chips"
  }, window.KStudio.SEGMENTS.map(s => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: s.id,
    className: 'st-chip pad' + (value === s.id ? ' on' : ''),
    onClick: () => onChange(s.id)
  }, s.name))));
}
function AuthShell({
  children,
  preview,
  previewLabel
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "st-auth"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-auth-l"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-auth-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-brand img"
  }), /*#__PURE__*/React.createElement("b", null, "KLINKS"), /*#__PURE__*/React.createElement("span", null, "por Assessoria Kurtz"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(UiToggle, null)), /*#__PURE__*/React.createElement("div", {
    className: "st-auth-form"
  }, children), window.KlinksBackend.mode === 'local' ? /*#__PURE__*/React.createElement("div", {
    className: "st-demo-bar"
  }, "Modo demonstra\xE7\xE3o \u2014 contas e p\xE1ginas ficam s\xF3 neste navegador.") : null), /*#__PURE__*/React.createElement("div", {
    className: "st-auth-r"
  }, previewLabel ? /*#__PURE__*/React.createElement("div", {
    className: "st-auth-tag"
  }, previewLabel) : null, preview ? /*#__PURE__*/React.createElement("div", {
    className: "st-phone st-auth-phone"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-phone-s"
  }, /*#__PURE__*/React.createElement(BioPage, {
    cfg: preview,
    preview: true
  }))) : null));
}
function AuthScreen({
  initial,
  onAuthed
}) {
  const B = window.KlinksBackend,
    K = window.KStudio;
  const [tab, setTab] = React.useState(initial || 'signup');
  const [name, setName] = React.useState('');
  const [slug, setSlug] = React.useState('');
  const [touchedSlug, setTouched] = React.useState(false);
  const [segment, setSegment] = React.useState('pizzaria');
  const [wa, setWa] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [pw, setPw] = React.useState('');
  const [agree, setAgree] = React.useState(true);
  const [step, setStep] = React.useState(0);
  const [err, setErr] = React.useState('');
  const [info, setInfo] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const check = useSlugCheck(tab === 'signup' ? slug : '');
  React.useEffect(() => {
    if (!touchedSlug) setSlug(B.slugify(name));
  }, [name]);
  const [showcase, setShowcase] = React.useState(null);
  const [touched, setTouchedForm] = React.useState(false);
  React.useEffect(() => {
    const sc = window.KLINKS_SHOWCASE_SLUG;
    if (!sc) return;
    B.init().then(() => B.engine.loadPublic(sc)).then(r => {
      if (r) setShowcase({
        ...K.DEFAULT,
        ...(K.migrateLegacy(r.config) || {}),
        slug: r.slug
      });
    }).catch(() => {});
  }, []);
  React.useEffect(() => {
    if (name.trim() || segment !== 'pizzaria') setTouchedForm(true);
  }, [name, segment]);
  const built = React.useMemo(() => ({
    ...K.buildConfig({
      name: name || 'Seu restaurante',
      slug: slug || 'seu-restaurante',
      segment,
      whatsapp: wa,
      pro: false
    }),
    plan: 'free'
  }), [name, slug, segment, wa]);
  const useShow = showcase && !touched;
  const preview = useShow ? showcase : built;
  const doSignup = async e => {
    e.preventDefault();
    setErr('');
    setInfo('');
    if (step === 0) {
      if (!name.trim()) return setErr('Digite o nome do restaurante.');
      if (check.state !== 'ok') return setErr(check.msg || 'Escolha um endereço disponível.');
      setStep(1);
      return;
    }
    if (!agree) return setErr('Aceite os termos para continuar.');
    setBusy(true);
    try {
      const r = await B.engine.signUp(email.trim(), pw);
      if (r.needsConfirm) {
        localStorage.setItem('klinks_pending', JSON.stringify({
          name,
          slug,
          segment,
          wa
        }));
        setInfo('Enviamos um link de confirmação para ' + email + '. Abra o e-mail, confirme e depois entre aqui — sua página será criada automaticamente.');
        setTab('login');
        setBusy(false);
        return;
      }
      await B.engine.createRestaurant(slug, K.buildConfig({
        name: name.trim(),
        slug,
        segment,
        whatsapp: wa,
        pro: false
      }));
      onAuthed();
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };
  const doLogin = async e => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      await B.engine.signIn(email.trim(), pw);
      onAuthed();
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };
  const doReset = async () => {
    if (!email) return setErr('Digite seu e-mail acima primeiro.');
    setBusy(true);
    try {
      await B.engine.resetPassword(email.trim());
      setInfo('Se esse e-mail tiver conta, enviamos um link para criar uma nova senha.');
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };
  const doFirst = async e => {
    e.preventDefault();
    setErr('');
    setInfo('');
    if (pw.length < 6) return setErr('A senha precisa ter pelo menos 6 caracteres.');
    setBusy(true);
    try {
      const r = await B.engine.signUp(email.trim(), pw);
      if (r.needsConfirm) {
        setInfo('Pronto! Enviamos um e-mail para ' + email + '. Abra e toque em “Confirmar meu e-mail” — sua página abre na hora.');
        setBusy(false);
        return;
      }
      onAuthed();
    } catch (x) {
      setErr(/registered|cadastrad/i.test(x.message) ? 'Esse e-mail já tem conta. Use “Entrar” ou “Esqueci minha senha”.' : x.message);
    }
    setBusy(false);
  };
  if (tab === 'first') return /*#__PURE__*/React.createElement(AuthShell, null, /*#__PURE__*/React.createElement("form", {
    onSubmit: doFirst
  }, /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Primeiro acesso"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead",
    style: {
      marginBottom: 20
    }
  }, "Sua p\xE1gina foi montada pela Assessoria Kurtz. Use o mesmo e-mail que voc\xEA passou para a gente e crie sua senha."), info ? /*#__PURE__*/React.createElement("div", {
    className: "st-ok"
  }, info) : null, err ? /*#__PURE__*/React.createElement("div", {
    className: "st-err"
  }, err) : null, /*#__PURE__*/React.createElement(SField, {
    label: "E-mail"
  }, /*#__PURE__*/React.createElement(SInput, {
    type: "email",
    value: email,
    onChange: setEmail,
    required: true,
    autoComplete: "email"
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Crie uma senha",
    hint: "M\xEDnimo de 6 caracteres."
  }, /*#__PURE__*/React.createElement(SInput, {
    type: "password",
    value: pw,
    onChange: setPw,
    required: true,
    minLength: 6,
    autoComplete: "new-password"
  })), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri full",
    disabled: busy
  }, busy ? 'Criando…' : 'Criar senha e acessar'), /*#__PURE__*/React.createElement("div", {
    className: "st-auth-links"
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setTab('login');
      setErr('');
      setInfo('');
    }
  }, "J\xE1 tenho senha \u2014 entrar"))));
  if (tab === 'login') return /*#__PURE__*/React.createElement(AuthShell, null, /*#__PURE__*/React.createElement("form", {
    onSubmit: doLogin
  }, /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Entrar"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "Edite sua p\xE1gina, suas ofertas e veja quem visitou."), info ? /*#__PURE__*/React.createElement("div", {
    className: "st-ok"
  }, info) : null, err ? /*#__PURE__*/React.createElement("div", {
    className: "st-err"
  }, err) : null, /*#__PURE__*/React.createElement(SField, {
    label: "E-mail"
  }, /*#__PURE__*/React.createElement(SInput, {
    type: "email",
    value: email,
    onChange: setEmail,
    required: true,
    autoComplete: "email"
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Senha"
  }, /*#__PURE__*/React.createElement(SInput, {
    type: "password",
    value: pw,
    onChange: setPw,
    required: true,
    autoComplete: "current-password"
  })), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri full",
    disabled: busy
  }, busy ? 'Entrando…' : 'Entrar'), /*#__PURE__*/React.createElement("div", {
    className: "st-auth-links"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: doReset
  }, "Esqueci minha senha"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setTab('first');
      setErr('');
      setInfo('');
    }
  }, "Primeiro acesso")), /*#__PURE__*/React.createElement("div", {
    className: "st-auth-links",
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setTab('signup');
      setErr('');
      setInfo('');
    }
  }, "Criar uma p\xE1gina nova"))));
  return /*#__PURE__*/React.createElement(AuthShell, {
    preview: preview,
    previewLabel: useShow ? 'Exemplo real · ' + showcase.profile.name : touched ? 'Prévia da sua página' : null
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: doSignup
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-stepper"
  }, /*#__PURE__*/React.createElement("span", {
    className: step >= 0 ? 'on' : ''
  }, "1 \xB7 Sua p\xE1gina"), /*#__PURE__*/React.createElement("span", {
    className: step >= 1 ? 'on' : ''
  }, "2 \xB7 Sua conta"), /*#__PURE__*/React.createElement("span", {
    className: "st-free-chip"
  }, "Gr\xE1tis \xB7 sem cart\xE3o")), /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, step === 0 ? 'Crie a página do seu restaurante' : 'Quase lá'), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, step === 0 ? 'Grátis e pronta em 2 minutos. Um link para a bio do Instagram com delivery, WhatsApp, oferta, horário e mapa.' : 'Com essa conta você entra para editar sua página de qualquer celular.'), err ? /*#__PURE__*/React.createElement("div", {
    className: "st-err"
  }, err) : null, step === 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SField, {
    label: "Nome do restaurante"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: name,
    onChange: setName,
    placeholder: "Ex.: Pinerolo Pizzaria",
    maxLength: 40,
    autoFocus: true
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
  }), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri full",
    disabled: check.state === 'checking'
  }, "Continuar")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SField, {
    label: "WhatsApp do restaurante",
    hint: "Vira o bot\xE3o \u201CChamar no WhatsApp\u201D. Com DDD."
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-pre"
  }, /*#__PURE__*/React.createElement("span", null, "+55"), /*#__PURE__*/React.createElement(SInput, {
    value: wa,
    onChange: v => setWa(v.replace(/\D/g, '')),
    inputMode: "numeric",
    placeholder: "47912345678"
  }))), /*#__PURE__*/React.createElement(SField, {
    label: "Seu e-mail"
  }, /*#__PURE__*/React.createElement(SInput, {
    type: "email",
    value: email,
    onChange: setEmail,
    required: true,
    autoComplete: "email"
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Crie uma senha",
    hint: "M\xEDnimo de 6 caracteres."
  }, /*#__PURE__*/React.createElement(SInput, {
    type: "password",
    value: pw,
    onChange: setPw,
    required: true,
    minLength: 6,
    autoComplete: "new-password"
  })), /*#__PURE__*/React.createElement("label", {
    className: "st-check"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: agree,
    onChange: e => setAgree(e.target.checked)
  }), "Li e aceito os termos de uso e a pol\xEDtica de privacidade."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "st-btn",
    onClick: () => setStep(0)
  }, "Voltar"), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri",
    style: {
      flex: 1
    },
    disabled: busy
  }, busy ? 'Criando sua página…' : 'Criar minha página grátis'))), /*#__PURE__*/React.createElement("div", {
    className: "st-auth-links"
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setTab('login');
      setErr('');
    }
  }, "J\xE1 tenho conta \u2014 entrar"))));
}

// Logado, mas sem página (ex.: confirmou o e-mail depois)
function CreatePage({
  user,
  onCreated,
  onSignOut
}) {
  const B = window.KlinksBackend,
    K = window.KStudio;
  const pend = (() => {
    try {
      return JSON.parse(localStorage.getItem('klinks_pending') || 'null');
    } catch (e) {
      return null;
    }
  })() || {};
  const [name, setName] = React.useState(pend.name || '');
  const [slug, setSlug] = React.useState(pend.slug || '');
  const [segment, setSegment] = React.useState(pend.segment || 'pizzaria');
  const [wa, setWa] = React.useState(pend.wa || '');
  const [err, setErr] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const check = useSlugCheck(slug);
  const [showcase, setShowcase] = React.useState(null);
  const [touched, setTouchedForm] = React.useState(false);
  React.useEffect(() => {
    const sc = window.KLINKS_SHOWCASE_SLUG;
    if (!sc) return;
    B.init().then(() => B.engine.loadPublic(sc)).then(r => {
      if (r) setShowcase({
        ...K.DEFAULT,
        ...(K.migrateLegacy(r.config) || {}),
        slug: r.slug
      });
    }).catch(() => {});
  }, []);
  React.useEffect(() => {
    if (name.trim() || segment !== 'pizzaria') setTouchedForm(true);
  }, [name, segment]);
  const built = React.useMemo(() => ({
    ...K.buildConfig({
      name: name || 'Seu restaurante',
      slug: slug || 'seu-restaurante',
      segment,
      whatsapp: wa,
      pro: false
    }),
    plan: 'free'
  }), [name, slug, segment, wa]);
  const useShow = showcase && !touched;
  const preview = useShow ? showcase : built;
  const submit = async e => {
    e.preventDefault();
    setErr('');
    if (!name.trim()) return setErr('Digite o nome do restaurante.');
    if (check.state !== 'ok') return setErr(check.msg || 'Escolha um endereço disponível.');
    setBusy(true);
    try {
      await B.engine.createRestaurant(slug, K.buildConfig({
        name: name.trim(),
        slug,
        segment,
        whatsapp: wa,
        pro: false
      }));
      localStorage.removeItem('klinks_pending');
      onCreated();
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };
  return /*#__PURE__*/React.createElement(AuthShell, {
    preview: preview,
    previewLabel: useShow ? 'Exemplo real · ' + showcase.profile.name : touched ? 'Prévia da sua página' : null
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: submit
  }, /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Crie sua p\xE1gina gr\xE1tis"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "Conta: ", /*#__PURE__*/React.createElement("b", null, user.email)), err ? /*#__PURE__*/React.createElement("div", {
    className: "st-err"
  }, err) : null, /*#__PURE__*/React.createElement(SField, {
    label: "Nome do restaurante"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: name,
    onChange: v => {
      setName(v);
      setSlug(B.slugify(v));
    },
    maxLength: 40
  })), /*#__PURE__*/React.createElement(SlugField, {
    slug: slug,
    setSlug: setSlug,
    check: check
  }), /*#__PURE__*/React.createElement(SegmentPick, {
    value: segment,
    onChange: setSegment
  }), /*#__PURE__*/React.createElement(SField, {
    label: "WhatsApp do restaurante"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-pre"
  }, /*#__PURE__*/React.createElement("span", null, "+55"), /*#__PURE__*/React.createElement(SInput, {
    value: wa,
    onChange: v => setWa(v.replace(/\D/g, '')),
    inputMode: "numeric"
  }))), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri full",
    disabled: busy
  }, busy ? 'Criando…' : 'Criar minha página grátis'), /*#__PURE__*/React.createElement("div", {
    className: "st-auth-links"
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onSignOut
  }, "Sair"))));
}
function NewPasswordScreen({
  onDone
}) {
  const B = window.KlinksBackend;
  const [pw, setPw] = React.useState(''),
    [pw2, setPw2] = React.useState('');
  const [busy, setBusy] = React.useState(false),
    [err, setErr] = React.useState('');
  const go = async e => {
    e.preventDefault();
    setErr('');
    if (pw.length < 6) return setErr('A senha precisa ter pelo menos 6 caracteres.');
    if (pw !== pw2) return setErr('As duas senhas não são iguais.');
    setBusy(true);
    try {
      await B.engine.updatePassword(pw);
      onDone();
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };
  return /*#__PURE__*/React.createElement(AuthShell, null, /*#__PURE__*/React.createElement("form", {
    onSubmit: go
  }, /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Crie sua nova senha"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead",
    style: {
      marginBottom: 20
    }
  }, "Escolha uma senha que voc\xEA n\xE3o usa em outros sites."), err ? /*#__PURE__*/React.createElement("div", {
    className: "st-err"
  }, err) : null, /*#__PURE__*/React.createElement(SField, {
    label: "Nova senha",
    hint: "M\xEDnimo de 6 caracteres."
  }, /*#__PURE__*/React.createElement(SInput, {
    type: "password",
    value: pw,
    onChange: setPw,
    required: true,
    autoComplete: "new-password"
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Repita a nova senha"
  }, /*#__PURE__*/React.createElement(SInput, {
    type: "password",
    value: pw2,
    onChange: setPw2,
    required: true,
    autoComplete: "new-password"
  })), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri full",
    disabled: busy
  }, busy ? 'Salvando…' : 'Salvar e entrar')));
}
function useUiTheme() {
  const [ui, setUi] = React.useState(() => localStorage.getItem('klinks_ui') || 'dark');
  React.useEffect(() => {
    document.documentElement.dataset.ui = ui;
    localStorage.setItem('klinks_ui', ui);
    window.dispatchEvent(new CustomEvent('klinksui', {
      detail: ui
    }));
  }, [ui]);
  React.useEffect(() => {
    const h = e => setUi(e.detail);
    window.addEventListener('klinksui', h);
    return () => window.removeEventListener('klinksui', h);
  }, []);
  return [ui, setUi];
}
function UiToggle({
  rail
}) {
  const [ui, setUi] = useUiTheme();
  const next = ui === 'dark' ? 'light' : 'dark';
  const icon = ui === 'dark' ? /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
  })) : /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"
  }));
  if (rail) return /*#__PURE__*/React.createElement("button", {
    className: "st-rb",
    onClick: () => setUi(next),
    "aria-label": next === 'light' ? 'Modo claro' : 'Modo escuro'
  }, icon, /*#__PURE__*/React.createElement("span", {
    className: "tip"
  }, next === 'light' ? 'Modo claro' : 'Modo escuro'));
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "st-btn sm",
    onClick: () => setUi(next)
  }, icon, next === 'light' ? 'Claro' : 'Escuro');
}
Object.assign(window, {
  AuthScreen,
  CreatePage,
  NewPasswordScreen,
  UiToggle,
  useUiTheme,
  useSlugCheck,
  SlugField,
  SegmentPick
});
