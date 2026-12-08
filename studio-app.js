
/* KLINKS Studio · app (sessão, publicação, layout) */
const RAIL = [['page', 'Minha página'], ['offers', 'Ofertas'], ['style', 'Aparência'], ['data', 'Dados'], ['share', 'Compartilhar']];
const RAIL_ICONS = {
  page: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5',
  offers: BP_PATHS.tag,
  style: 'M12 3.5s6.5 7 6.5 11.2a6.5 6.5 0 1 1-13 0C5.5 10.5 12 3.5 12 3.5z',
  data: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
  plan: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'
};
const RailIcon = ({
  id
}) => /*#__PURE__*/React.createElement("svg", {
  width: "22",
  height: "22",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: RAIL_ICONS[id]
}));
const clone = x => JSON.parse(JSON.stringify(x));
const lsGet = k => {
  try {
    return JSON.parse(localStorage.getItem(k) || 'null');
  } catch (e) {
    return null;
  }
};
const lsSet = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch (e) {
    return false;
  }
};
const stripPlan = c => {
  const {
    plan,
    ...r
  } = c;
  return r;
};
function Studio() {
  const B = window.KlinksBackend,
    K = window.KStudio;
  useUiTheme();
  const [phase, setPhase] = React.useState('boot');
  const [user, setUser] = React.useState(null);
  const [rest, setRest] = React.useState(null); // {slug, plan}
  const [cfg, setCfg] = React.useState(null);
  const [pub, setPub] = React.useState(null);
  const [bootErr, setBootErr] = React.useState('');
  const [isAdmin, setIsAdmin] = React.useState(false);
  const openPage = (r, admin) => {
    const live = {
      ...clone(K.DEFAULT),
      ...(K.migrateLegacy(r.config) || {}),
      slug: r.slug
    };
    delete live.plan;
    setRest({
      slug: r.slug,
      plan: K.effPlan(r),
      until: r.plan_until || null,
      admin: !!admin,
      ownerEmail: r.owner_email,
      claimed: r.claimed
    });
    setPub(JSON.stringify(live));
    setCfg(lsGet('klinks_draft_' + r.slug) || live);
    setPhase('editor');
  };
  const openClient = async slug => {
    setPhase('boot');
    try {
      const r = await B.engine.adminLoad(slug);
      if (!r) throw new Error('Página não encontrada.');
      openPage(r, true);
    } catch (e) {
      setBootErr(e.message);
      setPhase('error');
    }
  };
  const boot = React.useCallback(async () => {
    setPhase('boot');
    setBootErr('');
    try {
      await B.init();
      const u = await B.engine.getUser();
      if (!u) {
        setPhase('auth');
        return;
      }
      setUser(u);
      if (/[?&]reset=1/.test(location.search) || /type=(recovery|invite)/.test(location.hash)) {
        setPhase('newpw');
        return;
      }
      const adm = B.engine.isAdmin ? await B.engine.isAdmin() : false;
      setIsAdmin(adm);
      if (adm) {
        setPhase('admin');
        return;
      }
      const r = await B.engine.myRestaurant();
      if (!r) {
        setPhase('create');
        return;
      }
      openPage(r, false);
    } catch (e) {
      setBootErr(e.message);
      setPhase('error');
    }
  }, []);
  React.useEffect(() => {
    boot();
  }, []);
  const signOut = async () => {
    await B.engine.signOut();
    setUser(null);
    setRest(null);
    setCfg(null);
    setPhase('auth');
  };
  if (phase === 'boot') return /*#__PURE__*/React.createElement("div", {
    className: "st-login"
  }, /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "Carregando\u2026"));
  if (phase === 'error') return /*#__PURE__*/React.createElement("div", {
    className: "st-login"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-card",
    style: {
      maxWidth: 420
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "st-h1",
    style: {
      fontSize: 20
    }
  }, "N\xE3o conseguimos conectar"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, bootErr), /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri",
    onClick: boot
  }, "Tentar de novo")));
  if (phase === 'auth') {
    const p = location.pathname + location.search;
    return /*#__PURE__*/React.createElement(AuthScreen, {
      initial: /primeiro/.test(p) ? 'first' : /entrar|login/.test(p) ? 'login' : 'signup',
      onAuthed: boot
    });
  }
  if (phase === 'newpw') return /*#__PURE__*/React.createElement(NewPasswordScreen, {
    onDone: () => {
      history.replaceState(null, '', '/');
      boot();
    }
  });
  if (phase === 'admin') return /*#__PURE__*/React.createElement(AdminHome, {
    user: user,
    onOpen: openClient,
    onSignOut: signOut
  });
  if (phase === 'create') return /*#__PURE__*/React.createElement(CreatePage, {
    user: user,
    onCreated: boot,
    onSignOut: signOut
  });
  return /*#__PURE__*/React.createElement(Editor, {
    B: B,
    K: K,
    user: user,
    setUser: setUser,
    isAdmin: isAdmin,
    onAdminHome: () => setPhase('admin'),
    reload: boot,
    rest: rest,
    setRest: setRest,
    cfg: cfg,
    setCfg: setCfg,
    pub: pub,
    setPub: setPub,
    signOut: signOut
  });
}
function Editor({
  B,
  K,
  user,
  setUser,
  isAdmin,
  onAdminHome,
  reload,
  rest,
  setRest,
  cfg,
  setCfg,
  pub,
  setPub,
  signOut
}) {
  const [nav, setNav] = React.useState(() => ({
    panel: 'page',
    ...(lsGet('klinks_studio_nav') || {})
  }));
  const [toast, setToast] = React.useState('');
  const [pvOpen, setPvOpen] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const mainRef = React.useRef(null);
  React.useEffect(() => {
    if (!lsSet('klinks_draft_' + rest.slug, cfg)) setToast('Rascunho grande demais para este navegador. Publique ou use fotos menores.');
  }, [cfg]);
  React.useEffect(() => {
    lsSet('klinks_studio_nav', {
      panel: nav.panel
    });
  }, [nav.panel]);
  React.useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(''), 2800);
      return () => clearTimeout(t);
    }
  }, [toast]);
  React.useEffect(() => {
    const h = e => {
      if (JSON.stringify(cfg) !== pub) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [cfg, pub]);
  const plan = rest.plan,
    pro = plan === 'pro',
    limits = K.PLAN_LIMITS[plan];
  const full = {
    ...cfg,
    plan
  };
  const daysLeft = pro && rest.until ? Math.ceil((Date.parse(rest.until) - Date.now()) / 864e5) : null;
  const s = {
    cfg: full,
    nav,
    mode: B.mode,
    plan,
    pro,
    limits,
    until: rest.until,
    reload,
    daysLeft,
    admin: rest.admin,
    upgrade: feat => {
      setNav({
        panel: 'plan',
        feat: feat || null
      });
      if (mainRef.current) mainRef.current.scrollTop = 0;
      setPvOpen(false);
    },
    toast: setToast,
    user,
    setUser,
    isAdmin,
    publicUrl: B.liveUrl(rest.slug),
    shareUrl: B.shareUrl(rest.slug),
    prettyUrl: B.prettyUrl(rest.slug),
    upd: patch => setCfg(c => stripPlan({
      ...c,
      ...patch
    })),
    updP: (k, patch) => setCfg(c => ({
      ...c,
      [k]: {
        ...(c[k] || {}),
        ...patch
      }
    })),
    updBlock: (id, patch) => setCfg(c => ({
      ...c,
      blocks: c.blocks.map(b => b.id === id ? {
        ...b,
        ...patch
      } : b)
    })),
    addBlock: (type, preset, top) => {
      if (type === 'offer') {
        const act = cfg.blocks.filter(b => b.type === 'offer' && b.on && K.offerState(b).active).length;
        if (act >= limits.offers) {
          if (!pro) {
            s.upgrade('offers');
            return null;
          }
          setToast('Limite de ofertas ativas atingido.');
          return null;
        }
      }
      if (type === 'link' && !pro && cfg.blocks.filter(b => b.type === 'link' && b.on).length >= limits.links) {
        s.upgrade('ads');
        return null;
      }
      const b = K.newBlock(type, preset);
      setCfg(c => {
        const bl = [...c.blocks];
        if (top) {
          const i = bl.findIndex(x => x.type === 'link' && x.highlight);
          bl.splice(i + 1, 0, b);
        } else bl.push(b);
        return {
          ...c,
          blocks: bl
        };
      });
      if (!top) setNav({
        panel: 'page',
        sub: {
          kind: 'block',
          id: b.id
        }
      });
      return b.id;
    },
    duplicate: id => setCfg(c => {
      const i = c.blocks.findIndex(b => b.id === id);
      const bl = [...c.blocks];
      bl.splice(i + 1, 0, {
        ...clone(c.blocks[i]),
        id: K.uid()
      });
      return {
        ...c,
        blocks: bl
      };
    }),
    removeBlock: id => setCfg(c => ({
      ...c,
      blocks: c.blocks.filter(b => b.id !== id)
    })),
    moveBlock: (from, to) => setCfg(c => {
      const bl = [...c.blocks];
      const [x] = bl.splice(from, 1);
      bl.splice(to, 0, x);
      return {
        ...c,
        blocks: bl
      };
    }),
    go: n => {
      if (n.add) {
        n.add === 'link' ? setNav({
          panel: 'page',
          sub: {
            kind: 'add-link'
          }
        }) : s.addBlock(n.add);
      } else setNav(n);
      if (mainRef.current) mainRef.current.scrollTop = 0;
    },
    setPlan: async p => {
      if (B.engine.setPlan) {
        await B.engine.setPlan(rest.slug, p);
        setRest({
          ...rest,
          plan: p
        });
      }
    },
    discard: () => {
      setCfg(JSON.parse(pub));
      setToast('Alterações descartadas.');
    },
    signOut
  };
  const dirty = JSON.stringify(cfg) !== pub;
  const publish = async () => {
    setBusy(true);
    try {
      await (rest.admin ? B.engine.adminSave(rest.slug, cfg) : B.engine.saveConfig(rest.slug, cfg));
      setPub(JSON.stringify(cfg));
      const hid = pro ? 0 : K.hiddenOnFree(cfg).length;
      setToast(hid ? 'Publicado! ' + hid + (hid === 1 ? ' item Pro ficou' : ' itens Pro ficaram') + ' de fora da página.' : 'Publicado! Sua página já está atualizada.');
    } catch (e) {
      setToast('Não foi possível publicar: ' + e.message);
    }
    setBusy(false);
  };
  const t = K.resolveTheme(full);
  const sub = nav.sub;
  let panel;
  if (nav.panel === 'page' && sub?.kind === 'profile') panel = /*#__PURE__*/React.createElement(ProfileEditor, {
    s: s
  });else if (nav.panel === 'page' && sub?.kind === 'social') panel = /*#__PURE__*/React.createElement(SocialEditor, {
    s: s
  });else if (nav.panel === 'page' && sub?.kind === 'add-link') panel = /*#__PURE__*/React.createElement(AddLinkPicker, {
    s: s
  });else if (nav.panel === 'page' && sub?.kind === 'block') panel = /*#__PURE__*/React.createElement(BlockEditor, {
    s: s,
    id: sub.id
  });else if (nav.panel === 'offers') panel = /*#__PURE__*/React.createElement(OffersPanel, {
    s: s
  });else if (nav.panel === 'style') panel = /*#__PURE__*/React.createElement(StylePanel, {
    s: s
  });else if (nav.panel === 'data') panel = /*#__PURE__*/React.createElement(DataPanel, {
    s: s
  });else if (nav.panel === 'share') panel = /*#__PURE__*/React.createElement(SharePanel, {
    s: s
  });else if (nav.panel === 'plan') panel = /*#__PURE__*/React.createElement(PlanPanel, {
    s: s
  });else if (nav.panel === 'settings') panel = /*#__PURE__*/React.createElement(SettingsPanel, {
    s: s
  });else if (nav.panel === 'account') panel = /*#__PURE__*/React.createElement(AccountPanel, {
    s: s
  });else panel = /*#__PURE__*/React.createElement(PagePanel, {
    s: s
  });
  const stepsLeft = K.steps(full).filter(x => !x.done).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "st",
    "data-screen-label": nav.panel
  }, /*#__PURE__*/React.createElement("nav", {
    className: "st-rail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-brand img",
    title: "Assessoria Kurtz"
  }), isAdmin ? /*#__PURE__*/React.createElement("button", {
    className: "st-rb",
    onClick: () => {
      if (JSON.stringify(cfg) !== pub && !confirm('Há alterações não publicadas. Voltar mesmo assim? (o rascunho fica salvo neste navegador)')) return;
      onAdminHome();
    },
    "aria-label": "Clientes"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 10.5L12 4l9 6.5M5 9v11h14V9M10 20v-6h4v6"
  })), /*#__PURE__*/React.createElement("span", {
    className: "tip"
  }, "Todos os clientes (ADM)")) : null, RAIL.map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: 'st-rb' + (nav.panel === id ? ' on' : ''),
    onClick: () => s.go({
      panel: id
    }),
    "aria-label": label
  }, /*#__PURE__*/React.createElement(RailIcon, {
    id: id
  }), /*#__PURE__*/React.createElement("span", {
    className: "tip"
  }, label), id === 'page' && stepsLeft && !cfg.meta?.onboardingHidden ? /*#__PURE__*/React.createElement("span", {
    className: "badge"
  }) : null)), /*#__PURE__*/React.createElement("div", {
    className: "st-sp"
  }), /*#__PURE__*/React.createElement("button", {
    className: 'st-rb plan' + (pro ? ' pro' : '') + (nav.panel === 'plan' ? ' on' : ''),
    onClick: () => s.go({
      panel: 'plan'
    }),
    "aria-label": "Plano"
  }, /*#__PURE__*/React.createElement(RailIcon, {
    id: "plan"
  }), /*#__PURE__*/React.createElement("span", {
    className: "tip"
  }, pro ? 'Meu plano · Pro' : 'Assinar o Pro'), !pro ? /*#__PURE__*/React.createElement("span", {
    className: "badge"
  }) : null), /*#__PURE__*/React.createElement(UiToggle, {
    rail: true
  }), /*#__PURE__*/React.createElement("button", {
    className: 'st-rb' + (nav.panel === 'account' ? ' on' : ''),
    onClick: () => s.go({
      panel: 'account'
    }),
    "aria-label": "Minha conta"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"
  })), /*#__PURE__*/React.createElement("span", {
    className: "tip"
  }, "Minha conta")), /*#__PURE__*/React.createElement("button", {
    className: 'st-rb' + (nav.panel === 'settings' ? ' on' : ''),
    onClick: () => s.go({
      panel: 'settings'
    }),
    "aria-label": "Configura\xE7\xF5es"
  }, /*#__PURE__*/React.createElement(RailIcon, {
    id: "settings"
  }), /*#__PURE__*/React.createElement("span", {
    className: "tip"
  }, "Configura\xE7\xF5es"))), /*#__PURE__*/React.createElement("main", {
    className: "st-main",
    ref: mainRef
  }, !pro && !rest.admin && nav.panel !== 'plan' ? /*#__PURE__*/React.createElement("div", {
    className: "st-free-bar"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Plano Gr\xE1tis"), /*#__PURE__*/React.createElement("span", null, "Libere cupom por WhatsApp, ofertas programadas e dados completos por R$ 19,90/m\xEAs.")), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm pri",
    onClick: () => s.upgrade()
  }, "Ver o Pro")) : null, daysLeft != null && daysLeft <= 7 && !rest.admin && nav.panel !== 'plan' ? /*#__PURE__*/React.createElement("div", {
    className: "st-free-bar warn"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, daysLeft <= 0 ? 'Seu Pro venceu hoje' : 'Seu Pro vence em ' + daysLeft + (daysLeft === 1 ? ' dia' : ' dias')), /*#__PURE__*/React.createElement("span", null, "Renove para manter cupom, ofertas programadas e dados completos na sua p\xE1gina.")), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm pri",
    onClick: () => s.upgrade()
  }, "Renovar")) : null, rest.admin ? /*#__PURE__*/React.createElement("div", {
    className: "st-adm-bar"
  }, /*#__PURE__*/React.createElement("b", null, "ADM"), " ", pro ? 'Pro' : 'Grátis', " \xB7 Editando ", /*#__PURE__*/React.createElement("b", null, full.profile?.name || rest.slug), " \xB7 ", rest.claimed ? 'conta do dono ativa' : rest.ownerEmail ? 'aguardando primeiro acesso de ' + rest.ownerEmail : 'sem e-mail do dono') : null, B.mode === 'local' ? /*#__PURE__*/React.createElement("div", {
    className: "st-demo-bar top"
  }, "Modo demonstra\xE7\xE3o \u2014 tudo fica salvo s\xF3 neste navegador. Em useklinks.com usa o banco de dados real.") : null, panel), /*#__PURE__*/React.createElement("section", {
    className: 'st-pv' + (pvOpen ? ' open' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-glow",
    style: {
      background: `radial-gradient(60% 50% at 50% 30%, ${t.accent}55, transparent 70%)`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "st-pvbar"
  }, pvOpen ? /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm",
    onClick: () => setPvOpen(false)
  }, "Fechar") : null, /*#__PURE__*/React.createElement("div", {
    className: "st-url",
    title: s.shareUrl
  }, dirty ? /*#__PURE__*/React.createElement("span", {
    className: "st-dirty"
  }, /*#__PURE__*/React.createElement("i", null), "N\xE3o publicado") : /*#__PURE__*/React.createElement("span", null, "P\xE1gina publicada"), /*#__PURE__*/React.createElement("a", {
    href: s.publicUrl,
    target: "_blank",
    rel: "noopener"
  }, s.prettyUrl)), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm pri",
    disabled: !dirty || busy,
    onClick: publish
  }, busy ? 'Publicando…' : dirty ? 'Publicar' : 'Publicado'), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm light",
    onClick: () => {
      setPvOpen(false);
      s.go({
        panel: 'share'
      });
    }
  }, "Compartilhar")), /*#__PURE__*/React.createElement("div", {
    className: "st-phone"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-phone-s"
  }, /*#__PURE__*/React.createElement(BioPage, {
    cfg: full,
    preview: true
  })))), /*#__PURE__*/React.createElement("div", {
    className: "st-mob"
  }, /*#__PURE__*/React.createElement("button", {
    className: "st-btn pri",
    onClick: () => setPvOpen(true)
  }, "Ver p\xE1gina", dirty ? ' · publicar' : '')), toast ? /*#__PURE__*/React.createElement("div", {
    className: "st-toast"
  }, /*#__PURE__*/React.createElement(SI, {
    n: "check",
    size: 16,
    sw: 3
  }), toast) : null);
}
window.Studio = Studio;
