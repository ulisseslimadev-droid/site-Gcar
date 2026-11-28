/* ==========================================================================
   G-Car Mecânica Automotiva — script principal (JavaScript Vanilla)
   ========================================================================== */
(function () {
    "use strict";

    /* ----------------------------------------------------------------------
       DADOS CENTRALIZADOS DA EMPRESA
       Alterar SOMENTE aqui. O restante da página é atualizado automaticamente.
       ---------------------------------------------------------------------- */
    const BUSINESS = {
        name: "G-Car Mecânica Automotiva",

        phoneDisplay: "(84) 98127-2331",
        phoneRaw: "5584981272331",

        // WhatsApp (link wa.me). Com este campo preenchido, o site exibe o botão
        // flutuante e envia o formulário direto para o WhatsApp.
        whatsapp: "5584981272331",

        // Perfil da G-Car no Google (place_id). Usado no link "Avaliar no Google",
        // na rota e no "Abrir no Google Maps".
        googlePlaceId: "ChIJGUzVUNNXsgcRoW6_GPL3WWA",

        instagram: "https://www.instagram.com/gcarmecanicaautomotiva/",

        // PENDENTE: colar aqui o LINK OFICIAL de localização (fonte de verdade).
        mapsUrl: "",

        address: {
            street: "",
            number: "",
            neighborhood: "Cajupiranga",
            city: "Parnamirim",
            state: "RN",
            zipCode: ""
        },

        // Horários: seg. a sex. 08h–18h; sábado e domingo fechado.
        // Com hoursConfirmed = true aparece o selo "Aberto agora / Fechado agora".
        hoursConfirmed: true,
        timezone: "America/Fortaleza",
        hours: {
            // 0 = domingo ... 6 = sábado. [abertura, fechamento] em minutos.
            1: [480, 1080], 2: [480, 1080], 3: [480, 1080], 4: [480, 1080], 5: [480, 1080]
        }
    };

    /* Busca temporária pelo nome enquanto o link oficial não é informado. */
    const FALLBACK_QUERY = "G-Car Mecânica Automotiva Cajupiranga Parnamirim RN";
    const WA_DEFAULT_MSG = "Olá! Encontrei a G-Car pelo site e gostaria de falar sobre meu veículo.";

    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    document.documentElement.classList.add("js");

    /* ----------------------------------------------------------------------
       LINKS E DADOS DINÂMICOS
       ---------------------------------------------------------------------- */
    function placeParam(name) {
        return BUSINESS.googlePlaceId ? "&" + name + "=" + encodeURIComponent(BUSINESS.googlePlaceId) : "";
    }

    function mapsUrl() {
        return BUSINESS.mapsUrl ||
            "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(FALLBACK_QUERY) + placeParam("query_place_id");
    }

    function routeUrl() {
        // Com link oficial, o botão aponta diretamente para ele, sem modificações.
        return BUSINESS.mapsUrl ||
            "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(FALLBACK_QUERY) + placeParam("destination_place_id");
    }

    function reviewUrl() {
        return "https://search.google.com/local/writereview?placeid=" + encodeURIComponent(BUSINESS.googlePlaceId);
    }

    function whatsappUrl(text) {
        return "https://wa.me/" + BUSINESS.whatsapp + "?text=" + encodeURIComponent(text || WA_DEFAULT_MSG);
    }

    function formatAddress() {
        const a = BUSINESS.address;
        const street = [a.street, a.number].filter(Boolean).join(", ");
        const local = (a.neighborhood ? a.neighborhood + " — " : "") + a.city + "/" + a.state;
        const parts = [street, local, a.zipCode ? "CEP " + a.zipCode : ""].filter(Boolean);
        return parts.join(" · ");
    }

    function applyBusinessData() {
        $$('[data-link="phone"]').forEach((el) => { el.href = "tel:+" + BUSINESS.phoneRaw; });
        $$('[data-link="instagram"]').forEach((el) => { el.href = BUSINESS.instagram; });
        $$('[data-link="maps"]').forEach((el) => { el.href = mapsUrl(); });
        $$('[data-link="route"]').forEach((el) => { el.href = routeUrl(); });
        if (BUSINESS.googlePlaceId) $$('[data-link="review"]').forEach((el) => { el.href = reviewUrl(); });
        $$('[data-bind="phone"]').forEach((el) => { el.textContent = BUSINESS.phoneDisplay; });
        $$('[data-bind="address"]').forEach((el) => { el.textContent = formatAddress(); });
        $$("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });

        if (BUSINESS.whatsapp) {
            $$('[data-link="whatsapp"]').forEach((el) => { el.href = whatsappUrl(); });
            const wa = $(".wa-float");
            if (wa) {
                wa.href = whatsappUrl();
                wa.hidden = false;
                document.body.classList.add("has-wa");
            }
            // Barra mobile: WhatsApp | Orçamento | Rota
            const first = $('[data-actionbar="primary"]');
            if (first) {
                first.href = whatsappUrl();
                first.target = "_blank";
                first.rel = "noopener noreferrer";
                first.dataset.link = "whatsapp";
                first.dataset.track = "whatsapp";
                first.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-chat"/></svg><span>WhatsApp</span>';
            }
            const routeLabel = $("[data-route-label]");
            if (routeLabel) routeLabel.textContent = "Rota";
        }
    }

    /* ----------------------------------------------------------------------
       EVENTOS DE CONVERSÃO
       Enviam para dataLayer (GTM) ou gtag (GA4) se estiverem instalados.
       ---------------------------------------------------------------------- */
    function sendEvent(name, params) {
        const payload = Object.assign({ event: name }, params || {});
        if (Array.isArray(window.dataLayer)) window.dataLayer.push(payload);
        if (typeof window.gtag === "function") window.gtag("event", name, params || {});
    }

    function trackPhoneClick() { sendEvent("click_phone"); }
    function trackWhatsappClick() { sendEvent("click_whatsapp"); }
    function trackQuoteRequest() { sendEvent("quote_request"); }
    function trackMapClick() { sendEvent("click_route"); }
    function trackInstagramClick() { sendEvent("instagram_click"); }
    function trackReviewClick() { sendEvent("click_review"); }
    function trackFormStart() { sendEvent("form_start"); }
    function trackFormSubmit(channel) { sendEvent("form_submit", { channel: channel }); }

    const TRACKERS = {
        phone: trackPhoneClick,
        whatsapp: trackWhatsappClick,
        quote: trackQuoteRequest,
        route: trackMapClick,
        map: trackMapClick,
        instagram: trackInstagramClick,
        review: trackReviewClick
    };

    document.addEventListener("click", (e) => {
        const el = e.target.closest("[data-track]");
        if (el && TRACKERS[el.dataset.track]) TRACKERS[el.dataset.track]();
    });

    /* ----------------------------------------------------------------------
       FOCUS TRAP (menu mobile)
       ---------------------------------------------------------------------- */
    function trapFocus(container, e) {
        const focusables = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
            .filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    let lockCount = 0;
    function lockScroll(lock) {
        lockCount = Math.max(0, lockCount + (lock ? 1 : -1));
        document.body.classList.toggle("is-locked", lockCount > 0);
    }

    /* ----------------------------------------------------------------------
       HEADER: estado ao rolar + voltar ao topo
       ---------------------------------------------------------------------- */
    function initScrollUI() {
        const header = $("#header");
        const toTop = $(".to-top");
        let ticking = false;

        function update() {
            const y = window.scrollY;
            header.classList.toggle("is-scrolled", y > 24);
            if (toTop) {
                const show = y > 600;
                if (show && toTop.hidden) {
                    toTop.hidden = false;
                    requestAnimationFrame(() => toTop.classList.add("is-visible"));
                } else if (!show && !toTop.hidden) {
                    toTop.classList.remove("is-visible");
                    toTop.hidden = true;
                }
            }
            ticking = false;
        }

        window.addEventListener("scroll", () => {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        }, { passive: true });
        update();

        if (toTop) {
            toTop.addEventListener("click", () => {
                window.scrollTo({ top: 0 });
                const logo = $(".header__logo");
                if (logo) logo.focus({ preventScroll: true });
            });
        }
    }

    /* ----------------------------------------------------------------------
       MENU MOBILE (drawer)
       ---------------------------------------------------------------------- */
    function initDrawer() {
        const drawer = $("#drawer");
        const toggle = $(".menu-toggle");
        if (!drawer || !toggle) return;
        let isOpen = false;

        function open() {
            isOpen = true;
            drawer.hidden = false;
            lockScroll(true);
            toggle.setAttribute("aria-expanded", "true");
            requestAnimationFrame(() => {
                drawer.classList.add("is-open");
                const firstLink = $(".drawer__list a", drawer);
                if (firstLink) firstLink.focus();
            });
        }

        function close(returnFocus) {
            if (!isOpen) return;
            isOpen = false;
            drawer.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
            lockScroll(false);
            setTimeout(() => { if (!isOpen) drawer.hidden = true; }, 350);
            if (returnFocus) toggle.focus();
        }

        toggle.addEventListener("click", open);
        $$("[data-close-drawer]", drawer).forEach((el) => {
            el.addEventListener("click", () => close(!el.matches("a")));
        });
        drawer.addEventListener("keydown", (e) => {
            if (e.key === "Escape") close(true);
            if (e.key === "Tab") trapFocus($(".drawer__panel", drawer), e);
        });
        window.addEventListener("resize", () => { if (window.innerWidth >= 1140) close(false); });
    }

    /* ----------------------------------------------------------------------
       NAVEGAÇÃO ATIVA
       ---------------------------------------------------------------------- */
    function initActiveNav() {
        const links = $$(".nav__link");
        if (!links.length || !("IntersectionObserver" in window)) return;
        const map = new Map();
        links.forEach((link) => {
            const section = $(link.getAttribute("href"));
            if (section) map.set(section, link);
        });

        const visible = new Map();
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => visible.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0));
            let best = null; let bestRatio = 0;
            visible.forEach((ratio, section) => { if (ratio > bestRatio) { bestRatio = ratio; best = section; } });
            links.forEach((l) => { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
            if (best && map.get(best)) {
                map.get(best).classList.add("is-active");
                map.get(best).setAttribute("aria-current", "true");
            }
        }, { rootMargin: "-35% 0px -55% 0px", threshold: [0, .01, .25, .5, 1] });

        map.forEach((_, section) => io.observe(section));
    }

    /* ----------------------------------------------------------------------
       ANIMAÇÕES DE ENTRADA
       ---------------------------------------------------------------------- */
    function initReveal() {
        const items = $$(".rv");
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced || !("IntersectionObserver" in window)) {
            items.forEach((el) => el.classList.add("is-in"));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-in");
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });

        // pequeno escalonamento entre irmãos
        items.forEach((el) => {
            const siblings = el.parentElement ? $$(":scope > .rv", el.parentElement) : [];
            const index = siblings.indexOf(el);
            if (index > 0) el.style.transitionDelay = Math.min(index * 60, 360) + "ms";
            io.observe(el);
        });
    }

    /* ----------------------------------------------------------------------
       FAQ (accordion acessível)
       ---------------------------------------------------------------------- */
    function initAccordion() {
        $$(".acc__btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const expanded = btn.getAttribute("aria-expanded") === "true";
                btn.setAttribute("aria-expanded", String(!expanded));
                const panel = document.getElementById(btn.getAttribute("aria-controls"));
                if (panel) panel.hidden = expanded;
            });
        });
    }

    /* ----------------------------------------------------------------------
       ATALHOS PARA O FORMULÁRIO (sintomas e serviços preenchem o campo)
       ---------------------------------------------------------------------- */
    function goToForm(problem) {
        const select = $("#f-problema");
        if (select && problem) {
            const match = Array.from(select.options).find((o) => o.text === problem);
            if (match) select.value = match.value || match.text;
        }
        const form = $("#orcamento");
        if (form) form.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        const name = $("#f-nome");
        if (name) setTimeout(() => name.focus({ preventScroll: true }), 500);
        trackQuoteRequest();
    }

    function initShortcuts() {
        $$("[data-symptom]").forEach((btn) => {
            btn.addEventListener("click", () => goToForm(btn.dataset.symptom));
        });
        $$("[data-service]").forEach((link) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                goToForm(link.dataset.service);
            });
        });
    }

    /* ----------------------------------------------------------------------
       FORMULÁRIO DE AVALIAÇÃO
       Não faz diagnóstico: apenas organiza o relato do cliente em uma mensagem.
       ---------------------------------------------------------------------- */
    function initForm() {
        const form = $("#quote-form");
        if (!form) return;
        const result = $("#form-result");
        const preview = $("#form-preview");
        const copyBtn = $("#copy-msg");
        let started = false;

        form.addEventListener("input", () => {
            if (!started) { started = true; trackFormStart(); }
        });

        const phoneInput = $("#f-tel");
        phoneInput.addEventListener("input", () => {
            const d = phoneInput.value.replace(/\D/g, "").slice(0, 11);
            let out = d;
            if (d.length > 2) out = "(" + d.slice(0, 2) + ") " + d.slice(2);
            if (d.length > 7) out = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4);
            phoneInput.value = out;
        });

        const ano = $("#f-ano");
        ano.addEventListener("input", () => { ano.value = ano.value.replace(/\D/g, "").slice(0, 4); });

        const rules = [
            { id: "f-nome", test: (v) => v.trim().length >= 2, msg: "Informe seu nome." },
            { id: "f-tel", test: (v) => v.replace(/\D/g, "").length >= 10, msg: "Informe um telefone com DDD." },
            { id: "f-marca", test: (v) => v.trim().length >= 2, msg: "Informe a marca do veículo." },
            { id: "f-modelo", test: (v) => v.trim().length >= 1, msg: "Informe o modelo do veículo." }
        ];

        function setError(input, msg) {
            const field = input.closest(".field");
            const err = document.getElementById(input.id + "-err");
            if (field) field.classList.toggle("is-invalid", Boolean(msg));
            if (err) err.textContent = msg || "";
            if (msg) {
                input.setAttribute("aria-invalid", "true");
                input.setAttribute("aria-describedby", input.id + "-err");
            } else {
                input.removeAttribute("aria-invalid");
            }
        }

        function validate() {
            let firstInvalid = null;
            rules.forEach((r) => {
                const input = document.getElementById(r.id);
                const ok = r.test(input.value);
                setError(input, ok ? "" : r.msg);
                if (!ok && !firstInvalid) firstInvalid = input;
            });
            const lgpd = $("#f-lgpd");
            setError(lgpd, lgpd.checked ? "" : "Para continuar, é preciso autorizar o contato.");
            if (!lgpd.checked && !firstInvalid) firstInvalid = lgpd;
            return firstInvalid;
        }

        rules.forEach((r) => {
            const input = document.getElementById(r.id);
            input.addEventListener("blur", () => {
                if (input.value) setError(input, r.test(input.value) ? "" : r.msg);
            });
        });

        function buildMessage() {
            const v = (name) => (form.elements[name].value || "").trim();
            const vehicle = [v("marca"), v("modelo")].filter(Boolean).join(" ");
            const lines = [
                "Olá, G-Car!",
                "",
                "Vim pelo site e gostaria de solicitar uma avaliação.",
                "",
                "Nome: " + v("nome"),
                "Telefone: " + v("telefone"),
                "Veículo: " + vehicle + (v("veiculo") ? " (" + v("veiculo") + ")" : ""),
                "Ano: " + (v("ano") || "não informado"),
                "Motorização: " + (v("motorizacao") || "não informada"),
                "Combustível: " + (v("combustivel") || "não informado"),
                ""
            ];
            if (v("problema")) lines.push("Assunto: " + v("problema"), "");
            lines.push("O que percebi no carro:", "", v("mensagem") || "(sem descrição)", "", "Gostaria de saber como proceder.");
            return lines.join("\n");
        }

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const invalid = validate();
            if (invalid) { invalid.focus(); return; }

            const message = buildMessage();

            if (BUSINESS.whatsapp) {
                trackFormSubmit("whatsapp");
                window.open(whatsappUrl(message), "_blank", "noopener");
                $("#form-result-text").textContent = "Abrimos o WhatsApp com a sua mensagem. Se não abriu, copie o texto abaixo ou ligue para a G-Car.";
            } else {
                trackFormSubmit("copy_or_call");
            }

            preview.textContent = message;
            result.hidden = false;
            result.focus();
        });

        copyBtn.addEventListener("click", async () => {
            const label = $("span", copyBtn);
            try {
                await navigator.clipboard.writeText(preview.textContent);
                label.textContent = "Mensagem copiada";
            } catch (err) {
                const range = document.createRange();
                range.selectNodeContents(preview);
                const sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(range);
                label.textContent = "Texto selecionado — copie";
            }
            setTimeout(() => { label.textContent = "Copiar mensagem"; }, 2500);
        });
    }

    /* ----------------------------------------------------------------------
       ANTES E DEPOIS (componente oculto até haver material real)
       ---------------------------------------------------------------------- */
    function initCompare() {
        $$("[data-compare]").forEach((wrap) => {
            const range = $(".compare__range", wrap);
            if (!range) return;
            const update = () => wrap.style.setProperty("--pos", range.value + "%");
            range.addEventListener("input", update);
            update();
        });
    }

    /* ----------------------------------------------------------------------
       STATUS ABERTO/FECHADO (somente com horários confirmados)
       ---------------------------------------------------------------------- */
    function initOpenStatus() {
        if (!BUSINESS.hoursConfirmed) return;
        try {
            const parts = new Intl.DateTimeFormat("en-US", {
                timeZone: BUSINESS.timezone, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
            }).formatToParts(new Date());
            const get = (t) => (parts.find((p) => p.type === t) || {}).value;
            const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
            const day = days[get("weekday")];
            const minutes = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
            const range = BUSINESS.hours[day];
            const isOpen = Boolean(range) && minutes >= range[0] && minutes < range[1];
            $$("[data-open-status]").forEach((el) => {
                el.innerHTML = '<span class="status-pill' + (isOpen ? " is-open" : "") + '">' +
                    (isOpen ? "Aberto agora" : "Fechado agora") + "</span>";
                el.hidden = false;
            });
        } catch (err) {
            /* Sem suporte a timezone: o indicador simplesmente não aparece. */
        }
    }

    /* ----------------------------------------------------------------------
       INICIALIZAÇÃO
       ---------------------------------------------------------------------- */
    applyBusinessData();
    initScrollUI();
    initDrawer();
    initActiveNav();
    initReveal();
    initAccordion();
    initShortcuts();
    initForm();
    initCompare();
    initOpenStatus();
})();
