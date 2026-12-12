/* ==========================================================================
   Portfólio João Pedro — Interações (Fluxora Design System)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Sticky Header */
  const header = document.getElementById("site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 2. Menu Mobile */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 3. Animação ao Rolar (fadeSlideIn do Fluxora) */
  const animatedEls = document.querySelectorAll(".animate-on-scroll");
  if ("IntersectionObserver" in window && animatedEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    animatedEls.forEach((el) => observer.observe(el));
  } else {
    animatedEls.forEach((el) => el.classList.add("animate"));
  }

  /* 4. Seletor Interativo de Habilidades (Glass Stage) */
  const skillButtons = document.querySelectorAll("[data-skill-btn]");
  const skillQuote = document.getElementById("skill-quote");
  const skillMeta = document.getElementById("skill-meta");

  if (skillButtons.length && skillQuote && skillMeta) {
    skillButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("is-active")) return;

        skillButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        skillQuote.style.opacity = "0";
        skillMeta.style.opacity = "0";

        setTimeout(() => {
          skillQuote.innerHTML = btn.dataset.quote || "";
          skillMeta.innerHTML =
            (btn.dataset.title || "") +
            ' <span>— ' +
            (btn.dataset.subtitle || "") +
            "</span>";
          skillQuote.style.opacity = "1";
          skillMeta.style.opacity = "1";
        }, 220);
      });
    });
  }

  /* 5. Showcase Interativo de Projetos */
  const projectRows = document.querySelectorAll("[data-project-row]");
  const previewUrl = document.getElementById("preview-url");
  const previewBadge = document.getElementById("preview-badge");
  const previewTitle = document.getElementById("preview-title");
  const previewDesc = document.getElementById("preview-desc");
  const previewTiles = document.getElementById("preview-tiles");

  if (projectRows.length && previewTitle) {
    const projectDetails = {
      portfolio: {
        url: "joaopedro.dev / portfolio-fluxora",
        badge: "HTML5 • CSS3 • Design System",
        title: "Portfólio Pessoal Fluxora",
        desc: "Interface dark-glass responsiva construída com tokens CSS reutilizáveis, tipografia Inter, bento grid e documentação do Design System.",
        tiles: [
          { label: "Tokens CSS", value: "38 variáveis" },
          { label: "Responsividade", value: "Mobile & Desktop" },
          { label: "Semântica", value: "HTML5 acessível" },
          { label: "Identidade", value: "Fluxora Blue" }
        ]
      },
      agenda: {
        url: "joaopedro.dev / organizador-escolar",
        badge: "HTML5 • CSS3 • JavaScript",
        title: "Organizador Escolar 1º EM",
        desc: "Painel prático criado para organizar matérias do 1º ano do Ensino Médio, entregas de Desenvolvimento de Sistemas e metas semanais.",
        tiles: [
          { label: "Disciplinas", value: "Grade semanal" },
          { label: "Tarefas", value: "Filtro por status" },
          { label: "Armazenamento", value: "LocalStorage" },
          { label: "Foco", value: "Produtividade" }
        ]
      },
      logica: {
        url: "joaopedro.dev / lab-logica-js",
        badge: "Lógica • JavaScript • DOM",
        title: "Laboratório de Lógica & DOM",
        desc: "Coleção de mini desafios interativos (conversores, validação de formulários e cálculos) para consolidar lógica de programação.",
        tiles: [
          { label: "Estruturas", value: "Condicionais & Loops" },
          { label: "Validação", value: "Tempo real" },
          { label: "Código", value: "Funções limpas" },
          { label: "Prática", value: "Dev. Sistemas" }
        ]
      },
      landing: {
        url: "joaopedro.dev / vitrine-digital",
        badge: "UI Design • HTML • CSS Grid",
        title: "Vitrine Web Responsiva",
        desc: "Página conceitual para pequenos negócios aplicando noções de atendimento do curso de Mercado de Trabalho e design moderno.",
        tiles: [
          { label: "Layout", value: "CSS Grid & Flex" },
          { label: "Conversão", value: "CTA estratégico" },
          { label: "Performance", value: "CSS puro leve" },
          { label: "Base", value: "Informática & Web" }
        ]
      }
    };

    projectRows.forEach((row) => {
      row.addEventListener("click", () => {
        const key = row.dataset.projectRow;
        const data = projectDetails[key];
        if (!data) return;

        projectRows.forEach((r) => r.classList.remove("is-active"));
        row.classList.add("is-active");

        if (previewUrl) previewUrl.textContent = data.url;
        if (previewBadge) previewBadge.textContent = data.badge;
        previewTitle.textContent = data.title;
        if (previewDesc) previewDesc.textContent = data.desc;

        if (previewTiles) {
          previewTiles.innerHTML = data.tiles
            .map(
              (tile) => `
              <div class="device-mini-tile">
                <p style="font-size: 0.7rem; color: var(--text-muted);">${tile.label}</p>
                <p style="margin-top: 0.25rem; font-size: 0.875rem; font-weight: 600; color: var(--text-primary);">${tile.value}</p>
              </div>
            `
            )
            .join("");
        }
      });
    });
  }

  /* 6. Formulário de Contato (Feedback Visual) */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = contactForm.querySelector("#contato-nome")?.value.trim();
      const email = contactForm.querySelector("#contato-email")?.value.trim();
      const mensagem = contactForm.querySelector("#contato-mensagem")?.value.trim();

      if (!nome || !email || !mensagem) {
        formFeedback.textContent = "Por favor, preencha todos os campos antes de enviar.";
        formFeedback.classList.add("is-visible");
        return;
      }

      formFeedback.textContent = `Obrigado, ${nome}! Sua mensagem foi preparada com sucesso. Como este portfólio é estático (HTML/CSS/JS), você também pode falar direto pelos canais ao lado.`;
      formFeedback.classList.add("is-visible");
      contactForm.reset();
    });
  }

  /* 7. Copiar E-mail */
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const emailText = copyBtn.dataset.email || "joaopedro.dev@exemplo.com";
      const labelEl = copyBtn.querySelector("[data-copy-label]");
      try {
        await navigator.clipboard.writeText(emailText);
        if (labelEl) {
          const original = labelEl.textContent;
          labelEl.textContent = "Copiado!";
          setTimeout(() => {
            labelEl.textContent = original;
          }, 2000);
        }
      } catch {
        if (labelEl) labelEl.textContent = emailText;
      }
    });
  }
});
