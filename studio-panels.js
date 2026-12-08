
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* KLINKS Studio · painéis Página e Ofertas */
function blockMeta(b, cfg) {
  const K = window.KStudio;
  if (b.type === 'link') {
    const p = K.presetFor(b.icon);
    return {
      icon: b.icon === 'logo' ? 'link' : b.icon,
      color: p.color,
      title: b.label || 'Botão sem título',
      sub: K.linkHref(b, cfg) ? (b.highlight ? 'Destaque · ' : '') + (b.sub || K.linkHref(b, cfg)) : 'Falta o link'
    };
  }
  if (b.type === 'offer') {
    const st = K.offerState(b);
    return {
      icon: 'tag',
      color: '#ff5a1f',
      title: 'Oferta · ' + (b.title || 'sem título'),
      sub: st.active ? (b.priceTo ? 'R$ ' + b.priceTo + ' · ' : '') + (st.label || 'Sem prazo') : st.scheduled ? 'Programada · aparece ' + K.daysLabel(b.days) : 'Encerrada — não aparece na página'
    };
  }
  if (b.type === 'menu') {
    const n = (b.items || []).filter(x => x.name).length;
    return {
      icon: 'menu',
      color: '#7c3aed',
      title: b.title || 'Mais pedidos',
      sub: n ? n + (n === 1 ? ' produto' : ' produtos') : 'Adicione produtos'
    };
  }
  if (b.type === 'lead') return {
    icon: 'ticket',
    color: '#22c55e',
    title: 'Cupom por WhatsApp',
    sub: (b.coupon || 'Sem cupom') + ' · contatos em Dados'
  };
  if (b.type === 'map') return {
    icon: 'map',
    color: '#ea4335',
    title: 'Mapa',
    sub: b.address || 'Falta o endereço'
  };
  if (b.type === 'hours') {
    const s = K.statusNow(b.week);
    return {
      icon: 'clock',
      color: '#0ea5e9',
      title: 'Horário de funcionamento',
      sub: s.label
    };
  }
  if (b.type === 'review') return {
    icon: 'star',
    color: '#f5b301',
    title: b.label,
    sub: !b.url ? 'Falta o link de avaliação' : b.rating ? 'Nota ' + b.rating + (b.count ? ' · ' + b.count + ' avaliações' : '') : 'Avaliações no Google'
  };
  if (b.type === 'text') return {
    icon: 'text',
    color: '#64748b',
    title: b.title || 'Aviso',
    sub: b.text
  };
  return {
    icon: 'link',
    title: b.type
  };
}
function Onboarding({
  s
}) {
  const steps = window.KStudio.steps(s.cfg);
  const done = steps.filter(x => x.done).length;
  if (s.cfg.meta?.onboardingHidden) return null;
  const next = steps.find(x => !x.done);
  return /*#__PURE__*/React.createElement("div", {
    className: "st-onb"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-onb-h"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, done === steps.length ? 'Tudo pronto! Sua página está completa.' : 'Configure sua página em 6 passos'), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", null, done, " de ", steps.length, " conclu\xEDdos", next ? ' · próximo: ' + next.title.toLowerCase() : '')), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm",
    onClick: () => s.updP('meta', {
      onboardingHidden: true
    })
  }, "Ocultar")), /*#__PURE__*/React.createElement("div", {
    className: "st-prog"
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: done / steps.length * 100 + '%'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "st-steps"
  }, steps.map((x, i) => /*#__PURE__*/React.createElement("button", {
    key: x.id,
    className: 'st-step' + (x.done ? ' done' : '') + (x === next ? ' next' : ''),
    onClick: () => s.go(x.go)
  }, /*#__PURE__*/React.createElement("span", {
    className: "n"
  }, x.done ? /*#__PURE__*/React.createElement(SI, {
    n: "check",
    size: 14,
    sw: 3
  }) : i + 1), /*#__PURE__*/React.createElement("b", null, x.title), /*#__PURE__*/React.createElement("span", null, x.desc)))));
}
function PagePanel({
  s
}) {
  const K = window.KStudio,
    {
      cfg
    } = s;
  const [drag, setDrag] = React.useState(null);
  const groups = ['Vender', 'Conteúdo', 'Local'];
  const socials = K.socialLinks(cfg.social).length;
  const hid = !s.pro ? K.hiddenOnFree(cfg) : [];
  const nLinks = cfg.blocks.filter(b => b.type === 'link' && b.on).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "st-col"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Minha p\xE1gina"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "Tudo o que voc\xEA muda aqui aparece na pr\xE9via ao lado. Quando estiver bom, toque em ", /*#__PURE__*/React.createElement("b", null, "Publicar"), "."), /*#__PURE__*/React.createElement(Onboarding, {
    s: s
  }), /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, "Topo"), /*#__PURE__*/React.createElement("div", {
    className: "st-list"
  }, /*#__PURE__*/React.createElement(SRow, {
    icon: "instagram",
    color: "#2563eb",
    title: "Perfil",
    sub: cfg.profile.name,
    onClick: () => s.go({
      panel: 'page',
      sub: {
        kind: 'profile'
      }
    }),
    right: /*#__PURE__*/React.createElement(SI, {
      n: "chevron",
      size: 18,
      className: "st-chev"
    })
  }), /*#__PURE__*/React.createElement(SRow, {
    icon: "whatsapp",
    color: "#1e1b4b",
    title: "Redes sociais e WhatsApp",
    onClick: () => s.go({
      panel: 'page',
      sub: {
        kind: 'social'
      }
    }),
    right: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "st-cnt"
    }, socials), /*#__PURE__*/React.createElement(SI, {
      n: "chevron",
      size: 18
    }))
  })), /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, /*#__PURE__*/React.createElement("span", null, "Blocos da página · " + cfg.blocks.length + (!s.pro ? ' · botões ' + nLinks + '/' + s.limits.links : '')), /*#__PURE__*/React.createElement("span", {
    style: {
      letterSpacing: 0,
      textTransform: 'none',
      fontWeight: 600
    }
  }, "Arraste para reordenar")), /*#__PURE__*/React.createElement("div", {
    className: "st-list"
  }, cfg.blocks.map((b, i) => {
    const m0 = blockMeta(b, cfg),
      lk = hid.includes(b.id);
    const m = lk ? {
      ...m0,
      title: /*#__PURE__*/React.createElement(React.Fragment, null, m0.title, /*#__PURE__*/React.createElement(ProTag, null)),
      sub: 'Só aparece na página publicada com o Pro'
    } : m0;
    return /*#__PURE__*/React.createElement(SRow, _extends({
      key: b.id
    }, m, {
      cls: (b.on ? '' : 'off') + (drag === i ? ' drag' : ''),
      draggable: true,
      onDragStart: () => setDrag(i),
      onDragEnd: () => setDrag(null),
      onDragOver: e => {
        e.preventDefault();
        if (drag != null && drag !== i) {
          s.moveBlock(drag, i);
          setDrag(i);
        }
      },
      onClick: () => s.go({
        panel: 'page',
        sub: {
          kind: 'block',
          id: b.id
        }
      }),
      right: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SToggle, {
        on: b.on,
        onChange: v => s.updBlock(b.id, {
          on: v
        })
      }), /*#__PURE__*/React.createElement(SI, {
        n: "chevron",
        size: 18
      }))
    }), /*#__PURE__*/React.createElement("span", {
      className: "st-grip",
      onClick: e => e.stopPropagation()
    }, /*#__PURE__*/React.createElement("svg", {
      width: "10",
      height: "16",
      viewBox: "0 0 10 16",
      fill: "currentColor"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "2",
      cy: "2",
      r: "1.6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "8",
      cy: "2",
      r: "1.6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "2",
      cy: "8",
      r: "1.6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "8",
      cy: "8",
      r: "1.6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "2",
      cy: "14",
      r: "1.6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "8",
      cy: "14",
      r: "1.6"
    }))));
  })), /*#__PURE__*/React.createElement("h2", {
    className: "st-h1",
    style: {
      fontSize: 19,
      marginTop: 40
    }
  }, "Adicionar bloco"), groups.map(g => /*#__PURE__*/React.createElement(React.Fragment, {
    key: g
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, g), /*#__PURE__*/React.createElement("div", {
    className: "st-add"
  }, K.BLOCK_TYPES.filter(t => t.group === g).map(t => /*#__PURE__*/React.createElement(SRow, {
    key: t.type,
    icon: t.icon,
    color: t.color,
    title: /*#__PURE__*/React.createElement(React.Fragment, null, t.name, !s.pro && K.FREE.proBlocks.includes(t.type) ? /*#__PURE__*/React.createElement(ProTag, null) : null),
    sub: t.desc,
    onClick: () => t.type === 'link' ? s.go({
      panel: 'page',
      sub: {
        kind: 'add-link'
      }
    }) : t.type === 'offer' ? s.go({
      panel: 'offers'
    }) : s.addBlock(t.type),
    right: /*#__PURE__*/React.createElement("span", {
      className: "st-plus"
    }, "+")
  }))))));
}
function AddLinkPicker({
  s
}) {
  const K = window.KStudio;
  return /*#__PURE__*/React.createElement("div", {
    className: "st-col"
  }, /*#__PURE__*/React.createElement(SBack, {
    onClick: () => s.go({
      panel: 'page'
    }),
    label: "Minha p\xE1gina"
  }), /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Novo bot\xE3o"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "Escolha o tipo. J\xE1 vem com \xEDcone e texto prontos \u2014 voc\xEA s\xF3 cola o link."), /*#__PURE__*/React.createElement("div", {
    className: "st-add"
  }, K.LINK_PRESETS.map(p => /*#__PURE__*/React.createElement(SRow, {
    key: p.icon,
    icon: p.icon,
    color: p.color,
    title: p.label,
    onClick: () => s.addBlock('link', p),
    right: /*#__PURE__*/React.createElement("span", {
      className: "st-plus"
    }, "+")
  }))));
}
function ProfileEditor({
  s
}) {
  const p = s.cfg.profile,
    set = x => s.updP('profile', x);
  return /*#__PURE__*/React.createElement("div", {
    className: "st-col"
  }, /*#__PURE__*/React.createElement(SBack, {
    onClick: () => s.go({
      panel: 'page'
    }),
    label: "Minha p\xE1gina"
  }), /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Perfil"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "O topo da sua p\xE1gina: \xE9 o que o cliente v\xEA primeiro."), /*#__PURE__*/React.createElement(SField, {
    label: "Logo",
    hint: "Quadrada, de prefer\xEAncia com fundo. Aparece no c\xEDrculo."
  }, /*#__PURE__*/React.createElement(SImage, {
    value: p.logo,
    onChange: v => set({
      logo: v
    }),
    slot: "logo",
    slug: s.cfg.slug,
    shape: "round",
    label: "Enviar logo"
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Foto de capa",
    hint: "Uma foto do seu prato mais vendido ou do sal\xE3o funciona melhor."
  }, /*#__PURE__*/React.createElement(SImage, {
    value: p.cover,
    onChange: v => set({
      cover: v
    }),
    slot: "cover",
    slug: s.cfg.slug,
    shape: "wide",
    label: "Enviar capa"
  })), p.cover ? /*#__PURE__*/React.createElement(SField, {
    label: "Posi\xE7\xE3o da capa"
  }, /*#__PURE__*/React.createElement(SRange, {
    value: p.coverY,
    onChange: v => set({
      coverY: v
    })
  })) : null, /*#__PURE__*/React.createElement(SField, {
    label: "Nome do restaurante"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: p.name,
    onChange: v => set({
      name: v
    }),
    maxLength: 40
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Frase curta",
    hint: "O que voc\xEA vende e onde. Ex.: \u201CRod\xEDzio de sushi \xB7 Penha-SC\u201D."
  }, /*#__PURE__*/React.createElement(SText, {
    value: p.tagline,
    onChange: v => set({
      tagline: v
    }),
    maxLength: 120,
    style: {
      minHeight: 70
    }
  })));
}
function SocialEditor({
  s
}) {
  const so = s.cfg.social,
    set = x => s.updP('social', x);
  return /*#__PURE__*/React.createElement("div", {
    className: "st-col"
  }, /*#__PURE__*/React.createElement(SBack, {
    onClick: () => s.go({
      panel: 'page'
    }),
    label: "Minha p\xE1gina"
  }), /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Redes sociais"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "Aparecem como \xEDcones embaixo do nome. Deixe em branco o que n\xE3o usa."), /*#__PURE__*/React.createElement(SField, {
    label: "WhatsApp",
    hint: "Com DDD, s\xF3 n\xFAmeros. Ex.: 47 91234-5678"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-pre"
  }, /*#__PURE__*/React.createElement("span", null, "+55"), /*#__PURE__*/React.createElement(SInput, {
    value: so.whatsapp?.replace(/^55/, ''),
    onChange: v => set({
      whatsapp: v.replace(/\D/g, '')
    }),
    inputMode: "numeric",
    placeholder: "47912345678"
  }))), /*#__PURE__*/React.createElement(SField, {
    label: "Instagram"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-pre"
  }, /*#__PURE__*/React.createElement("span", null, "@"), /*#__PURE__*/React.createElement(SInput, {
    value: so.instagram,
    onChange: v => set({
      instagram: v.replace('@', '')
    }),
    placeholder: "seurestaurante"
  }))), /*#__PURE__*/React.createElement(SField, {
    label: "TikTok"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-pre"
  }, /*#__PURE__*/React.createElement("span", null, "@"), /*#__PURE__*/React.createElement(SInput, {
    value: so.tiktok,
    onChange: v => set({
      tiktok: v.replace('@', '')
    })
  }))), /*#__PURE__*/React.createElement(SField, {
    label: "Facebook",
    hint: "Link completo da p\xE1gina"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: so.facebook,
    onChange: v => set({
      facebook: v
    }),
    placeholder: "facebook.com/seurestaurante"
  })));
}
function BlockEditor({
  s,
  id
}) {
  const K = window.KStudio;
  const b = s.cfg.blocks.find(x => x.id === id);
  if (!b) return /*#__PURE__*/React.createElement("div", {
    className: "st-col"
  }, /*#__PURE__*/React.createElement(SBack, {
    onClick: () => s.go({
      panel: 'page'
    })
  }), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "Bloco removido."));
  const set = x => s.updBlock(id, x);
  const back = b.type === 'offer' && s.nav.from === 'offers' ? {
    panel: 'offers'
  } : {
    panel: 'page'
  };
  const m = blockMeta(b, s.cfg);
  let body = null;
  if (b.type === 'link') {
    const pr = K.presetFor(b.icon);
    body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SField, {
      label: "Tipo de bot\xE3o"
    }, /*#__PURE__*/React.createElement("div", {
      className: "st-chips"
    }, K.LINK_PRESETS.map(p => /*#__PURE__*/React.createElement("button", {
      key: p.icon,
      className: 'st-chip' + (b.icon === p.icon ? ' on' : ''),
      onClick: () => set({
        icon: p.icon
      })
    }, /*#__PURE__*/React.createElement("i", {
      style: {
        background: p.color
      }
    }, /*#__PURE__*/React.createElement(SI, {
      n: p.icon,
      size: 16,
      sw: 2
    })), p.short)), s.cfg.profile.logo ? /*#__PURE__*/React.createElement("button", {
      className: 'st-chip' + (b.icon === 'logo' ? ' on' : ''),
      onClick: () => set({
        icon: 'logo'
      })
    }, /*#__PURE__*/React.createElement("i", {
      style: {
        background: `center/cover url(${s.cfg.profile.logo})`
      }
    }), "Logo") : null)), /*#__PURE__*/React.createElement(SField, {
      label: "Texto do bot\xE3o"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.label,
      onChange: v => set({
        label: v
      }),
      maxLength: 42
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Texto menor (opcional)",
      hint: "Ex.: \u201CEntrega em ~35 min\u201D ou \u201CAtendimento at\xE9 23h\u201D."
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.sub,
      onChange: v => set({
        sub: v
      }),
      maxLength: 60
    })), pr.kind === 'whatsapp' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SField, {
      label: "N\xFAmero do WhatsApp",
      hint: s.cfg.social.whatsapp && !b.phone ? 'Vazio = usa o número das Redes sociais.' : 'Com DDD, só números.'
    }, /*#__PURE__*/React.createElement("div", {
      className: "st-pre"
    }, /*#__PURE__*/React.createElement("span", null, "+55"), /*#__PURE__*/React.createElement(SInput, {
      value: b.phone?.replace(/^55/, ''),
      onChange: v => set({
        phone: v.replace(/\D/g, '')
      }),
      inputMode: "numeric"
    }))), /*#__PURE__*/React.createElement(SField, {
      label: "Mensagem que j\xE1 vem escrita",
      hint: "O cliente s\xF3 aperta enviar \u2014 voc\xEA j\xE1 sabe que veio da bio."
    }, /*#__PURE__*/React.createElement(SText, {
      value: b.msg,
      onChange: v => set({
        msg: v
      }),
      style: {
        minHeight: 70
      }
    }))) : pr.kind === 'phone' ? /*#__PURE__*/React.createElement(SField, {
      label: "Telefone"
    }, /*#__PURE__*/React.createElement("div", {
      className: "st-pre"
    }, /*#__PURE__*/React.createElement("span", null, "+55"), /*#__PURE__*/React.createElement(SInput, {
      value: b.phone?.replace(/^55/, ''),
      onChange: v => set({
        phone: v.replace(/\D/g, '')
      }),
      inputMode: "numeric"
    }))) : /*#__PURE__*/React.createElement(SField, {
      label: "Link",
      hint: pr.kind === 'maps' ? 'Vazio = usa o endereço do bloco Mapa.' : pr.hint
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.url,
      onChange: v => set({
        url: v.trim()
      }),
      placeholder: "https://",
      inputMode: "url"
    })), /*#__PURE__*/React.createElement("div", {
      className: "st-card",
      style: {
        padding: '4px 16px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "st-tgrow"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Bot\xE3o em destaque"), /*#__PURE__*/React.createElement("span", null, "Cor forte. Use s\xF3 no principal (normalmente o pedido).")), /*#__PURE__*/React.createElement(SToggle, {
      on: b.highlight,
      onChange: v => set({
        highlight: v
      })
    }))));
  }
  const hidB = !s.pro && K.hiddenOnFree(s.cfg).includes(b.id);
  if (b.type === 'offer') {
    const st = K.offerState(b);
    body = /*#__PURE__*/React.createElement(React.Fragment, null, hidB ? /*#__PURE__*/React.createElement(ProNote, {
      s: s,
      feat: "offers"
    }, "No Gr\xE1tis s\xF3 1 oferta fica no ar. Esta aparece na pr\xE9via, mas n\xE3o na p\xE1gina publicada.") : null, /*#__PURE__*/React.createElement(SField, {
      label: "Foto do produto",
      hint: "Foto real vende mais que arte. Bem iluminada, de cima ou 45\xB0."
    }, /*#__PURE__*/React.createElement(SImage, {
      value: b.image,
      onChange: v => set({
        image: v
      }),
      slot: 'offer-' + b.id,
      slug: s.cfg.slug,
      shape: "wide"
    })), b.image ? /*#__PURE__*/React.createElement(SField, {
      label: "Posi\xE7\xE3o da foto"
    }, /*#__PURE__*/React.createElement(SRange, {
      value: b.imageY,
      onChange: v => set({
        imageY: v
      })
    })) : null, /*#__PURE__*/React.createElement(SField, {
      label: "Etiqueta",
      hint: "Ex.: Pizza do m\xEAs \xB7 S\xF3 hoje \xB7 Combo"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.eyebrow,
      onChange: v => set({
        eyebrow: v
      }),
      maxLength: 24
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Nome da oferta"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.title,
      onChange: v => set({
        title: v
      }),
      maxLength: 50
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Descri\xE7\xE3o"
    }, /*#__PURE__*/React.createElement(SText, {
      value: b.desc,
      onChange: v => set({
        desc: v
      }),
      maxLength: 180,
      style: {
        minHeight: 70
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "st-two"
    }, /*#__PURE__*/React.createElement(SField, {
      label: "Pre\xE7o de (R$)"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.priceFrom,
      onChange: v => set({
        priceFrom: v
      }),
      inputMode: "decimal",
      placeholder: "89,90"
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Pre\xE7o por (R$)"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.priceTo,
      onChange: v => set({
        priceTo: v
      }),
      inputMode: "decimal",
      placeholder: "69,90"
    }))), /*#__PURE__*/React.createElement(SField, {
      label: "Cupom (opcional)",
      hint: "O cliente toca e copia. Crie o mesmo cupom no seu card\xE1pio digital."
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.coupon,
      onChange: v => set({
        coupon: v.toUpperCase().replace(/\s/g, '')
      }),
      placeholder: "PIZZA10"
    })), /*#__PURE__*/React.createElement(SField, {
      label: /*#__PURE__*/React.createElement(React.Fragment, null, "Dias em que aparece", !s.pro ? /*#__PURE__*/React.createElement(ProTag, null) : null),
      hint: (b.days || []).length && b.days.length < 7 ? 'Aparece só ' + K.daysLabel(b.days) + '. Nos outros dias some sozinha.' : 'Todos os dias. Toque nos dias para programar (ex.: “Terça do hambúrguer”).'
    }, /*#__PURE__*/React.createElement("div", {
      className: "st-chips"
    }, K.WEEK_S.map((w, i) => {
      const ds = b.days && b.days.length ? b.days : [0, 1, 2, 3, 4, 5, 6];
      const on = ds.includes(i);
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        className: 'st-chip' + (on && ds.length < 7 ? ' on' : ''),
        onClick: () => {
          if (!s.pro) return s.upgrade('offers');
          let n = on ? ds.filter(x => x !== i) : [...ds, i];
          if (ds.length === 7) n = [i];
          set({
            days: n.length && n.length < 7 ? n : []
          });
        }
      }, w);
    }))), /*#__PURE__*/React.createElement(SField, {
      label: "Termina em",
      hint: st.active || st.scheduled ? 'Depois dessa data a oferta some sozinha da página. Vazio = sem prazo.' : 'Já encerrou — está escondida. Mude a data para voltar.'
    }, /*#__PURE__*/React.createElement("input", {
      type: "date",
      className: "st-in",
      value: b.ends || '',
      onChange: e => set({
        ends: e.target.value
      }),
      style: {
        colorScheme: 'dark'
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "st-two"
    }, /*#__PURE__*/React.createElement(SField, {
      label: "Texto do bot\xE3o"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.cta,
      onChange: v => set({
        cta: v
      }),
      maxLength: 24
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Link do bot\xE3o"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.url,
      onChange: v => set({
        url: v.trim()
      }),
      placeholder: "Link do produto no card\xE1pio"
    }))));
  }
  if (b.type === 'map') body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SField, {
    label: "Endere\xE7o completo",
    hint: "Rua, n\xFAmero, bairro e cidade \u2014 igual aparece no Google Maps."
  }, /*#__PURE__*/React.createElement(SText, {
    value: b.address,
    onChange: v => set({
      address: v
    }),
    style: {
      minHeight: 70
    },
    placeholder: "R. Tim\xF3teo Perfeito Flores, 3482 - Gravat\xE1, Penha - SC"
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Texto do bot\xE3o"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: b.label,
    onChange: v => set({
      label: v
    })
  })), b.address ? /*#__PURE__*/React.createElement("div", {
    className: "st-card",
    style: {
      padding: 0,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("iframe", {
    title: "mapa",
    src: K.mapsEmbed(b.address),
    style: {
      width: '100%',
      height: 220,
      border: 0,
      display: 'block'
    },
    loading: "lazy"
  })) : null);
  if (b.type === 'hours') body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "st-lead",
    style: {
      marginTop: -10
    }
  }, "Com isso, a p\xE1gina mostra ", /*#__PURE__*/React.createElement("b", null, "\u201CAberto agora\u201D"), " ou ", /*#__PURE__*/React.createElement("b", null, "\u201CFechado \xB7 abre \xE0s 18h30\u201D"), " sozinha. Se fecha depois da meia-noite, \xE9 s\xF3 colocar o hor\xE1rio (ex.: 01:00)."), /*#__PURE__*/React.createElement("div", {
    className: "st-card",
    style: {
      padding: '4px 16px'
    }
  }, b.week.map((w, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "st-tgrow"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 80
    }
  }, /*#__PURE__*/React.createElement("b", null, K.WEEK[i])), w.on ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center',
      flex: 1,
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "time",
    className: "st-in",
    style: {
      width: 110,
      height: 38,
      colorScheme: 'dark'
    },
    value: w.open,
    onChange: e => set({
      week: b.week.map((x, j) => j === i ? {
        ...x,
        open: e.target.value
      } : x)
    })
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--s-mut)'
    }
  }, "\xE0s"), /*#__PURE__*/React.createElement("input", {
    type: "time",
    className: "st-in",
    style: {
      width: 110,
      height: 38,
      colorScheme: 'dark'
    },
    value: w.close,
    onChange: e => set({
      week: b.week.map((x, j) => j === i ? {
        ...x,
        close: e.target.value
      } : x)
    })
  })) : /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'right',
      color: 'var(--s-mut)',
      fontSize: 13
    }
  }, "Fechado"), /*#__PURE__*/React.createElement(SToggle, {
    on: w.on,
    onChange: v => set({
      week: b.week.map((x, j) => j === i ? {
        ...x,
        on: v
      } : x)
    })
  })))), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm",
    style: {
      marginTop: 12
    },
    onClick: () => set({
      week: b.week.map(() => ({
        ...(b.week.find(x => x.on) || b.week[0]),
        on: true
      }))
    })
  }, "Copiar o 1\xBA hor\xE1rio para todos os dias"));
  if (b.type === 'review') {
    const qs = [0, 1, 2].map(i => (b.quotes || [])[i] || {
      text: '',
      who: ''
    });
    const setQ = (i, x) => set({
      quotes: qs.map((q, j) => j === i ? {
        ...q,
        ...x
      } : q)
    });
    body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ProNote, {
      s: s,
      feat: "review"
    }, "Nota e depoimentos aparecem na pr\xE9via, mas na p\xE1gina publicada o Gr\xE1tis mostra s\xF3 o bot\xE3o \u201CAvalie a gente\u201D."), /*#__PURE__*/React.createElement(SField, {
      label: "Texto do bot\xE3o"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.label,
      onChange: v => set({
        label: v
      })
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Link de avalia\xE7\xE3o do Google",
      hint: "No Perfil da Empresa no Google: \u201CPedir avalia\xE7\xF5es\u201D \u2192 copiar link. Come\xE7a com g.page/r/\u2026"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.url,
      onChange: v => set({
        url: v.trim()
      }),
      placeholder: "https://g.page/r/..."
    })), /*#__PURE__*/React.createElement("div", {
      className: "st-two"
    }, /*#__PURE__*/React.createElement(SField, {
      label: "Nota no Google",
      hint: "Copie do Google. Vazio = s\xF3 o bot\xE3o."
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.rating,
      onChange: v => set({
        rating: v.replace(/[^\d,.]/g, '').replace('.', ',').slice(0, 3)
      }),
      placeholder: "4,9",
      inputMode: "decimal"
    })), /*#__PURE__*/React.createElement(SField, {
      label: "N\xBA de avalia\xE7\xF5es"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.count,
      onChange: v => set({
        count: v.replace(/\D/g, '')
      }),
      placeholder: "312",
      inputMode: "numeric"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "st-sec"
    }, "Depoimentos (at\xE9 3)"), /*#__PURE__*/React.createElement("p", {
      className: "st-lead",
      style: {
        marginTop: -4
      }
    }, "Copie avalia\xE7\xF5es reais do seu Google. Prova social perto do bot\xE3o de pedido aumenta os cliques."), qs.map((q, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "st-two"
    }, /*#__PURE__*/React.createElement(SField, {
      label: 'Depoimento ' + (i + 1)
    }, /*#__PURE__*/React.createElement(SText, {
      value: q.text,
      onChange: v => setQ(i, {
        text: v
      }),
      maxLength: 160,
      style: {
        minHeight: 60
      },
      placeholder: "Melhor pizza da cidade, chegou quentinha!"
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Nome"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: q.who,
      onChange: v => setQ(i, {
        who: v
      }),
      maxLength: 30,
      placeholder: "Ana P."
    })))));
  }
  if (b.type === 'menu') {
    const its = b.items || [];
    const setI = (iid, x) => set({
      items: its.map(it => it.id === iid ? {
        ...it,
        ...x
      } : it)
    });
    body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ProNote, {
      s: s,
      feat: "menu"
    }, "\u201CMais pedidos\u201D aparece na pr\xE9via, mas s\xF3 vai para a p\xE1gina publicada com o Pro."), /*#__PURE__*/React.createElement(SField, {
      label: "T\xEDtulo do bloco"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.title,
      onChange: v => set({
        title: v
      }),
      maxLength: 30,
      placeholder: "Mais pedidos"
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Link padr\xE3o",
      hint: "Para onde vai quem toca num produto (seu card\xE1pio digital). Cada produto pode ter um link pr\xF3prio."
    }, /*#__PURE__*/React.createElement(SInput, {
      value: b.url,
      onChange: v => set({
        url: v.trim()
      }),
      placeholder: "https://",
      inputMode: "url"
    })), its.map((it, i) => /*#__PURE__*/React.createElement("div", {
      key: it.id,
      className: "st-card",
      style: {
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("b", {
      style: {
        flex: 1
      }
    }, "Produto ", i + 1), i > 0 ? /*#__PURE__*/React.createElement("button", {
      className: "st-btn sm",
      onClick: () => {
        const n = [...its];
        [n[i - 1], n[i]] = [n[i], n[i - 1]];
        set({
          items: n
        });
      }
    }, "Subir") : null, /*#__PURE__*/React.createElement("button", {
      className: "st-btn sm danger",
      style: {
        marginLeft: 6
      },
      onClick: () => set({
        items: its.filter(x => x.id !== it.id)
      })
    }, "Remover")), /*#__PURE__*/React.createElement(SField, {
      label: "Foto"
    }, /*#__PURE__*/React.createElement(SImage, {
      value: it.image,
      onChange: v => setI(it.id, {
        image: v
      }),
      slot: 'menu-' + it.id,
      slug: s.cfg.slug,
      shape: "round"
    })), /*#__PURE__*/React.createElement("div", {
      className: "st-two"
    }, /*#__PURE__*/React.createElement(SField, {
      label: "Nome"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: it.name,
      onChange: v => setI(it.id, {
        name: v
      }),
      maxLength: 40
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Pre\xE7o (R$)"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: it.price,
      onChange: v => setI(it.id, {
        price: v
      }),
      inputMode: "decimal",
      placeholder: "49,90"
    }))), /*#__PURE__*/React.createElement(SField, {
      label: "Descri\xE7\xE3o curta (opcional)"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: it.desc,
      onChange: v => setI(it.id, {
        desc: v
      }),
      maxLength: 70
    })), /*#__PURE__*/React.createElement(SField, {
      label: "Link pr\xF3prio (opcional)"
    }, /*#__PURE__*/React.createElement(SInput, {
      value: it.url,
      onChange: v => setI(it.id, {
        url: v.trim()
      }),
      placeholder: "Link do produto no card\xE1pio",
      inputMode: "url"
    })))), its.length < 6 ? /*#__PURE__*/React.createElement("button", {
      className: "st-btn sm",
      onClick: () => set({
        items: [...its, {
          id: K.uid(),
          name: '',
          desc: '',
          price: '',
          image: '',
          url: ''
        }]
      })
    }, "+ Adicionar produto") : /*#__PURE__*/React.createElement("p", {
      className: "st-lead"
    }, "M\xE1ximo de 6 produtos. Menos \xE9 mais: 3 campe\xF5es vendem melhor."));
  }
  if (b.type === 'lead') body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ProNote, {
    s: s,
    feat: "lead"
  }, "O cupom por WhatsApp aparece na pr\xE9via, mas s\xF3 vai para a p\xE1gina publicada (e junta contatos) com o Pro."), /*#__PURE__*/React.createElement("p", {
    className: "st-lead",
    style: {
      marginTop: -10
    }
  }, "O cliente deixa o WhatsApp e recebe o cupom na hora. Os contatos ficam em ", /*#__PURE__*/React.createElement("b", null, "Dados \u2192 Contatos"), ", prontos para voc\xEA mandar promo\xE7\xF5es. Ele marca a autoriza\xE7\xE3o (LGPD) antes de enviar."), /*#__PURE__*/React.createElement(SField, {
    label: "T\xEDtulo"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: b.title,
    onChange: v => set({
      title: v
    }),
    maxLength: 50
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Texto"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: b.desc,
    onChange: v => set({
      desc: v
    }),
    maxLength: 90
  })), /*#__PURE__*/React.createElement("div", {
    className: "st-two"
  }, /*#__PURE__*/React.createElement(SField, {
    label: "Cupom",
    hint: "Crie o mesmo cupom no seu card\xE1pio digital."
  }, /*#__PURE__*/React.createElement(SInput, {
    value: b.coupon,
    onChange: v => set({
      coupon: v.toUpperCase().replace(/\s/g, '')
    }),
    placeholder: "BEMVINDO10"
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Texto do bot\xE3o"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: b.cta,
    onChange: v => set({
      cta: v
    }),
    maxLength: 24
  }))), /*#__PURE__*/React.createElement(SField, {
    label: "Link para usar o cupom",
    hint: "Depois de ganhar o cupom, aparece o bot\xE3o \u201CUsar no pedido\u201D."
  }, /*#__PURE__*/React.createElement(SInput, {
    value: b.url,
    onChange: v => set({
      url: v.trim()
    }),
    placeholder: "Link do seu card\xE1pio digital",
    inputMode: "url"
  })));
  if (b.type === 'text') body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SField, {
    label: "T\xEDtulo (opcional)"
  }, /*#__PURE__*/React.createElement(SInput, {
    value: b.title,
    onChange: v => set({
      title: v
    }),
    placeholder: "Ex.: Feriado de Natal"
  })), /*#__PURE__*/React.createElement(SField, {
    label: "Texto"
  }, /*#__PURE__*/React.createElement(SText, {
    value: b.text,
    onChange: v => set({
      text: v
    }),
    maxLength: 400
  })));
  return /*#__PURE__*/React.createElement("div", {
    className: "st-col"
  }, /*#__PURE__*/React.createElement(SBack, {
    onClick: () => s.go(back),
    label: back.panel === 'offers' ? 'Ofertas' : 'Minha página'
  }), /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "st-ic",
    style: {
      background: m.color
    }
  }, /*#__PURE__*/React.createElement(SI, {
    n: m.icon,
    size: 18,
    sw: 2
  })), b.type === 'offer' ? 'Oferta' : m.title), /*#__PURE__*/React.createElement("div", {
    className: "st-card",
    style: {
      padding: '4px 16px',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-tgrow"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Vis\xEDvel na p\xE1gina"), /*#__PURE__*/React.createElement("span", null, "Desligue para esconder sem apagar.")), /*#__PURE__*/React.createElement(SToggle, {
    on: b.on,
    onChange: v => set({
      on: v
    })
  }))), body, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 26
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm",
    onClick: () => s.duplicate(id)
  }, "Duplicar"), /*#__PURE__*/React.createElement("button", {
    className: "st-btn sm danger",
    onClick: () => {
      if (confirm('Apagar este bloco?')) {
        s.removeBlock(id);
        s.go(back);
      }
    }
  }, "Apagar bloco")));
}
function OffersPanel({
  s
}) {
  const K = window.KStudio;
  const offers = s.cfg.blocks.filter(b => b.type === 'offer');
  const open = id => s.go({
    panel: 'page',
    sub: {
      kind: 'block',
      id
    },
    from: 'offers'
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "st-col"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "st-h1"
  }, "Ofertas"), /*#__PURE__*/React.createElement("p", {
    className: "st-lead"
  }, "Promo\xE7\xF5es com foto, pre\xE7o, cupom e prazo. Quando a data passa, a oferta sai da p\xE1gina sozinha \u2014 voc\xEA nunca mais esquece promo\xE7\xE3o vencida no ar."), !s.pro ? /*#__PURE__*/React.createElement(ProNote, {
    s: s,
    feat: "offers"
  }, "No Gr\xE1tis, 1 oferta por vez e todos os dias. Com o Pro: ofertas ilimitadas e programadas por dia da semana (\u201CTer\xE7a do hamb\xFArguer\u201D).") : null, /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, /*#__PURE__*/React.createElement("span", null, "Suas ofertas · " + offers.length)), /*#__PURE__*/React.createElement("div", {
    className: "st-list"
  }, offers.length ? offers.map(b => {
    const m = blockMeta(b, s.cfg);
    return /*#__PURE__*/React.createElement(SRow, _extends({
      key: b.id
    }, m, {
      cls: b.on && K.offerState(b).active ? '' : 'off',
      onClick: () => open(b.id),
      right: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SToggle, {
        on: b.on,
        onChange: v => s.updBlock(b.id, {
          on: v
        })
      }), /*#__PURE__*/React.createElement(SI, {
        n: "chevron",
        size: 18
      }))
    }));
  }) : /*#__PURE__*/React.createElement("div", {
    className: "st-card",
    style: {
      color: 'var(--s-mut)',
      fontSize: 14
    }
  }, "Nenhuma oferta ainda. Comece por um modelo abaixo.")), /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, "Come\xE7ar de um modelo"), /*#__PURE__*/React.createElement("div", {
    className: "st-add"
  }, K.OFFER_TEMPLATES.map(t => /*#__PURE__*/React.createElement(SRow, {
    key: t.name,
    icon: t.coupon ? 'ticket' : 'tag',
    color: "#ff5a1f",
    title: t.name,
    sub: t.title,
    onClick: () => {
      const id = s.addBlock('offer', t, true);
      if (id) open(id);
    },
    right: /*#__PURE__*/React.createElement("span", {
      className: "st-plus"
    }, "+")
  }))), /*#__PURE__*/React.createElement("div", {
    className: "st-sec"
  }, "Dica"), /*#__PURE__*/React.createElement("div", {
    className: "st-ins"
  }, /*#__PURE__*/React.createElement("div", {
    className: "st-in-row"
  }, /*#__PURE__*/React.createElement(SI, {
    n: "star",
    size: 18
  }), /*#__PURE__*/React.createElement("span", null, "Uma oferta por vez converte melhor que tr\xEAs. Coloque a oferta logo abaixo do bot\xE3o de pedido e divulgue nos stories com \u201Clink na bio\u201D."))));
}
Object.assign(window, {
  PagePanel,
  AddLinkPicker,
  ProfileEditor,
  SocialEditor,
  BlockEditor,
  OffersPanel,
  blockMeta
});
