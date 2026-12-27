/* apps.html: passa as telas de cada app para um único dispositivo e muda-o com o scroll. */
(() => {
	const raiz = document.documentElement;
	const palco = document.querySelector(".palco");
	const aparelho = palco.querySelector(".aparelho");
	const ecra = palco.querySelector(".ecra");
	const tema = document.querySelector('meta[name="theme-color"]');
	const apps = [...document.querySelectorAll(".app")];
	const escolhida = new Map();
	const costas = palco.querySelector(".costas span");
	const calmo = matchMedia("(prefers-reduced-motion: reduce)");
	const CAMADAS = 13;
	let ativa = null;

	/* ---------- Dispositivo 3D ---------- */

	for (let i = 1; i <= CAMADAS; i++) {
		const c = document.createElement("i");
		c.className = i === 1 || i === CAMADAS ? "camada canto" : "camada";
		c.style.setProperty("--n", i / CAMADAS);
		aparelho.append(c);
	}

	const suave = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
	const rato = { x: 0, y: 0 };
	let arrasto = 0, inicio = null, quadro = 0;
	let ry = -250, rx = 14; // ângulo de partida: o dispositivo entra a rodar

	// Uma volta por app. Na fronteira entre duas apps está de costas (180°), e é aí que a tela troca.
	function volta() {
		const c = ativa.getBoundingClientRect();
		const f = (innerHeight / 2 - c.top) / c.height;
		const ultima = ativa === apps.at(-1);
		const entra = ativa === apps[0] ? 0 : 1 - suave(f / 0.3);
		return 360 * apps.indexOf(ativa) + 180 * ((ultima ? 0 : suave((f - 0.7) / 0.3)) - entra);
	}

	function rodar() {
		quadro = 0;
		if (calmo.matches) { aparelho.style.transform = "none"; return; }
		const largo = aparelho.classList.contains("largo");
		const alvoY = volta() + (largo ? -14 : -24) + rato.x * (largo ? 14 : 24) + arrasto;
		const alvoX = 5 - rato.y * 9;
		ry += (alvoY - ry) * 0.11;
		rx += (alvoX - rx) * 0.11;
		aparelho.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
		const frente = Math.sin((ry * Math.PI) / 180);
		ecra.style.setProperty("--luz", `${(50 + frente * 90).toFixed(1)}%`);
		if (Math.abs(alvoY - ry) + Math.abs(alvoX - rx) > 0.05) pedir();
	}
	const pedir = () => { quadro ||= requestAnimationFrame(rodar); };

	addEventListener("scroll", pedir, { passive: true });
	addEventListener("resize", pedir, { passive: true });
	calmo.addEventListener("change", pedir);
	addEventListener("pointermove", (ev) => {
		if (inicio !== null) arrasto = (ev.clientX - inicio) * 0.7;
		else if (ev.pointerType === "mouse") {
			rato.x = (ev.clientX / innerWidth) * 2 - 1;
			rato.y = (ev.clientY / innerHeight) * 2 - 1;
		}
		pedir();
	}, { passive: true });
	palco.addEventListener("pointerdown", (ev) => { inicio = ev.clientX; palco.classList.add("rodou"); });
	const largar = () => { inicio = null; arrasto = 0; pedir(); };
	addEventListener("pointerup", largar);
	addEventListener("pointercancel", largar);

	/* ---------- Telas ---------- */

	function mostrar(app, img) {
		escolhida.set(app, img);
		app.querySelectorAll(".telas button").forEach((b) => b.setAttribute("aria-pressed", String(b.tela === img)));
		const r = img.getAttribute("width") / img.getAttribute("height");
		const largo = r > 1;
		app.classList.toggle("largo", largo);
		if (app !== ativa || img.classList.contains("agora")) return;
		const atual = ecra.querySelector(".agora");
		ecra.querySelector(".antes")?.classList.remove("antes");
		atual?.classList.replace("agora", "antes");
		img.classList.add("agora");
		ecra.querySelectorAll("img").forEach((i) => i.setAttribute("aria-hidden", String(i !== img)));
		aparelho.classList.toggle("largo", largo);
		aparelho.style.setProperty("--r", r);
		pedir();
	}

	function ativar(app) {
		if (app === ativa) return;
		ativa = app;
		document.body.style.setProperty("--fundo", app.dataset.fundo);
		document.body.style.setProperty("--tinta", app.dataset.tinta);
		tema.content = app.dataset.fundo;
		costas.textContent = app.querySelector("h2").textContent;
		document.querySelectorAll(".indice a").forEach((a) => {
			if (a.hash === "#" + app.id) a.setAttribute("aria-current", "true");
			else a.removeAttribute("aria-current");
		});
		mostrar(app, escolhida.get(app));
	}

	apps.forEach((app) => {
		const telas = app.querySelector(".telas");
		app.removeAttribute("style"); // a cor passa a vir do body, comum a toda a página
		const figuras = [...telas.querySelectorAll("figure")];
		figuras.forEach((fig, i) => {
			const img = fig.querySelector("img");
			const nome = fig.querySelector("figcaption");
			if (!i) escolhida.set(app, img);
			img.draggable = false;
			ecra.append(img);
			const b = document.createElement("button");
			const texto = document.createElement("span");
			texto.id = nome.id;
			texto.dataset.i18n = nome.dataset.i18n;
			texto.textContent = nome.textContent;
			b.type = "button";
			b.tela = img;
			b.setAttribute("aria-pressed", String(!i));
			b.append(texto);
			b.addEventListener("click", () => mostrar(app, img));
			fig.replaceWith(b);
		});
		telas.hidden = figuras.length < 2;
	});

	raiz.classList.add("js");
	palco.hidden = false;
	ativar(apps[0]);
	const vigia = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && ativar(e.target)), { rootMargin: "-50% 0px -50% 0px" });
	apps.forEach((app) => vigia.observe(app));
})();
