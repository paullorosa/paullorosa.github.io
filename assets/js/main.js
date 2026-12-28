// Paulo de Araújo Rosa portfolio · main.js

(() => {
	"use strict";

	/* ---------- i18n ---------- */

	const STRINGS = {
		pt: {
			"art-learn-capa": "LearnWisdom, boas-vindas",
			"ap-learn-capa": "Boas-vindas",
			"art-ia": "Nenhuma arte desta página foi gerada por IA.",
			"art-enredo-missao": "Enredo, editor de missões",
			"art-fonte-leitura": "Fonte da Vida, leitura com áudio, 2026",
			"art-fonte-leitura-escuro": "Fonte da Vida, tema escuro, 2026",
			"ap-fonte-leitura": "Leitura com áudio",
			"art-fonte-devocional": "Fonte da Vida, devocional",
			"art-drap-editor": "DrapCoding, editor de páginas",
			"art-kukura-doacoes": "Kukura, doações",
			"art-kukura-jornada": "Kukura, jornada",
			"art-metahuman": "MetaHuman feito com o GenesisBridge. O movimento é da Epic Games.",
			"v-pause": "Pausar vídeo",
			"w-equip": "Empoderando Moçambique",
			"w-cohen": "Marcenaria artesanal, Estados Unidos",
			"w-caper": "Escritório de advogados, Brasil, 2024",
			"s-dev": "Código",
			"s-design": "Design",
			"s-3d": "3D e vídeo",
			"l-bridge": "Leva personagens do Daz para MetaHuman no Unreal",
			"l-gear": "Edita roupa no Blender e devolve-a ao jogo no Unreal",
			"l-kyno": "Captura de movimento com uma interface em Godot",
			"l-ce": "Gera texturas, arte e lettering no próprio computador",
			"l-nooso": "Um lançador e um gestor de ficheiros para Android",
			"bio": "Faço apps, jogos e as ferramentas com que os construo. Frontend, design e 3D em Moçambique, há mais de 14 anos.",
			"art-retrato-lenco": "Retrato com lenço",
			"art-retrato-trancas": "Retrato com tranças",
			"art-perfil-2": "Perfil com dreadlocks",
			"art-perfil-1": "Perfil",
			"art-retrato-sentado": "Rapaz sentado",
			"art-figura-cidade": "Figura na cidade",
			"art-personagem-crianca": "Personagem infantil",
			"a-3d": "Retratos e personagens 3D",
			"art-carro": "Carro em parque de estacionamento",
			"art-bicicleta": "Manobra de bicicleta",
			"art-danca": "Dança na rua",
			"art-retrato-anim": "Retrato animado",
			"art-carrinha-anim": "Carrinha laranja",
			"art-urbanzone-motion": "UrbanZone, motion, 2011",
			"a-scene": "Cenas e animação",
			"art-nhamas-bar": "Nhama's Bar, fachada",
			"art-maliha": "Maliha, letreiro 3D, 2023",
			"art-carrinha": "Decoração de viatura, 2022",
			"art-lales": "Lales Fashion, logótipo, 2022",
			"art-fams-app": "FAMS, app de campo, 2022",
			"art-ovoflow-app": "OvoFlow, app de venda de ovos, 2023",
			"art-sbl-app": "SBL Supermercados, app de compras, 2022",
			"art-perpi-catalogo": "Perpi, catálogo, 2025",
			"art-perpi-produto": "Perpi, produto, 2025",
			"art-perpi-carrinho": "Perpi, carrinho, 2025",
			"art-kukura-recursos": "Kukura, recursos em tema escuro, 2025",
			"art-kukura-login": "Kukura, entrada, 2025",
			"art-fams-painel": "FAMS, painel de controlo",
			"art-ovoflow-marca": "OvoFlow, identidade, 2023",
			"art-union-trading": "Union Trading, camião, 2022",
			"art-juris-folheto": "Juris, folheto, 2021",
			"art-rollup-empoderando": "Empoderando Moçambique, roll-up, 2023",
			"art-rollup-solucoes": "Empoderando Moçambique, soluções, 2023",
			"art-urbanzone": "UrbanZone, logótipo, 2022",
			"a-brand": "Marca e espaços",
			"v-prev": "Anterior",
			"v-close": "Fechar",
			"v-next": "Seguinte",
			"art-retrato-folhas": "Retrato entre folhas",
			"art-retrato-turbante": "Retrato com turbante",
			"art-retrato-olhar": "Retrato, estudo de pele",
			"art-figura-jardim": "Figura no jardim",
			"art-homem-rua": "Homem encostado",
			"art-uz-personagem": "Personagem UrbanZone",
			"art-carro-viaduto": "Carro sob o viaduto",
			"art-autocarro-2011": "Em cima do autocarro",
			"art-ghousia-noite": "Farmácia Ghousia, letreiro à noite, 2022",
			"art-manna": "Manna Software, logótipo",
			"art-c-pres": "C-Pres, logótipo",
			"art-greenmoz": "GreenMoz, roll-up",
			"art-hack4life": "Hack4Life, cartaz, 2024",
			"art-fina-flor": "Fina Flor, folheto, 2023",
			"a-ui": "Apps e interfaces",
			"art-juris-app": "Juris, app",
			"art-recall-ui": "reCall, interface, 2022",
			"art-recall-capa": "reCall, capa da loja, 2023",
			"art-doar": "Doar para Transformar, protótipo",
			"a-proc": "Processo",
			"art-leao-malha": "Leão, malha, 2025",
			"art-leao-cabeca": "Leão, materiais, 2025",
			"art-leao-corpo": "Leão, corpo completo, 2025",
			"art-blender-2016": "Carro no Blender, 2016",
			"art-escultura-2013": "Escultura digital, 2013",
			"art-sub": "Interfaces de apps, personagens 3D, animação e marcas. Clica numa imagem para a ver em grande.",
			"ap-dica": "Arrasta para rodar",
			"ap-cv": "Descarregar CV",
			"ap-end": "Vamos falar?",
			"ap-end-p": "Esta página é HTML, CSS e JavaScript, sem frameworks. O código está aberto.",
			"ap-mail": "Enviar email",
			"ap-code": "Ver o código",
			"ap-port": "Portfólio completo",
			"nav-apps": "Apps",
			"ap-nterra": "O jogo do STOP para bares, igrejas e eventos. Cada pessoa responde no telemóvel, a TV mostra a partida e um tablet controla tudo, em tempo real e sem internet.",
			"ap-nterra-rodada": "Rodada",
			"ap-nterra-resultado": "Resultado",
			"ap-nterra-tv": "Ecrã da TV",
			"ap-juris": "As leis de Moçambique explicadas em linguagem simples, em texto e áudio. Mais de 20.000 pessoas já a usaram.",
			"ap-juris-inicio": "Início",
			"ap-kukura": "Liga associações a quem as quer apoiar: causas, doações e um percurso guiado para cada organização crescer.",
			"ap-kukura-causas": "Causas",
			"ap-kukura-doacoes": "Doações",
			"ap-kukura-jornada": "Jornada",
			"ap-fonte": "A Bíblia em áudio com o texto sincronizado, em línguas africanas. Continua a funcionar sem internet.",
			"ap-fonte-inicio": "Início",
			"ap-fonte-livros": "Livros",
			"ap-fonte-devocional": "Devocional",
			"ap-learn": "Aprender inglês a ouvir. O texto acompanha a voz e basta tocar numa palavra para ver o que significa.",
			"ap-learn-ler": "Ler e ouvir",
			"ap-learn-licoes": "Lições",
			"ap-fams": "Gestão de agricultores e agentes de campo. No terreno marca-se a área de produção no mapa. No escritório usa-se a versão de desktop.",
			"ap-fams-entrada": "Telemóvel",
			"ap-fams-mapa": "Mapa",
			"ap-fams-desktop": "Desktop",
			"ap-salmodia": "A Bíblia cantada, com uma cassete como leitor. Está em desenvolvimento.",
			"ap-salmodia-entrada": "Entrada",
			"ap-salmodia-livros": "Livros",
			"ap-kaia": "Desenha-se a rua e a cidade nasce à volta: prédios, passeios, rios e pontes, em 3D. Os mapas saem prontos para jogos.",
			"ap-kaia-cidade": "Cidade",
			"ap-kaia-desenho": "Desenho",
			"ap-kaia-rua": "Rua",
			"ap-enredo": "Escrever as missões de um jogo sem programar. Cada missão é uma lista de passos, e a história liga-as umas às outras.",
			"ap-enredo-missao": "Missão",
			"ap-enredo-historia": "História",
			"ap-drap": "Editor visual de páginas que trabalha sem internet. Arrastam-se blocos de Bootstrap, Material, Ionic ou Tailwind e exporta-se o código.",
			"ap-drap-editor": "Editor",
			"ap-juris-papel": "Design e frontend meus, em equipa com a Empoderando Moçambique, que faz o backend.",
			"ap-fonte-papel": "Design e frontend meus, em equipa com a Empoderando Moçambique, que faz o backend.",
			"ap-learn-papel": "Design e frontend meus, em equipa com a Empoderando Moçambique, que faz o backend.",
			"ap-kukura-papel": "Design e frontend meus, em equipa com a Empoderando Moçambique, que faz o backend.",
			"ap-fams-papel": "Design e frontend meus, em equipa com a Empoderando Moçambique, que faz o backend.",
			"ap-nterra-papel": "Design e código meus.",
			"ap-kaia-papel": "Design e código meus.",
			"ap-enredo-papel": "Design e código meus.",
			"ap-salmodia-papel": "Design e código meus.",
			"ap-drap-papel": "Design e código meus, sobre o GrapesJS. Começou num pequeno exemplo público no GitHub.",
			"nav-inicio": "Início",
			"nav-artes": "Artes",
			"nav-contacto": "Contacto",
			"ap-h1": "Apps de Paulo de Araújo Rosa",
			"ap-kaia-site": "Página do Kaia",
			"p-dondo": "Portal oficial do município",
			"p-abastece": "Onde há combustível, em tempo real",
			"p-semmo": "Sistema de Emergência Médica de Moçambique",
			"p-doamoz": "Doações na área da saúde",
			"p-perpi": "Compras online, com a MZ-Coders",
			"p-manna": "Gestão para hotelaria e turismo",
			"p-cyanga": "De 2020, hoje faz parte da Fonte da Vida",
			"p-tambem": "Também ajudei em Aidai, Geenetech e Recall",
			"w-fonte": "Site da app",
			"w-learn": "Site da app",
			"w-juris": "Site da app",
			"os": "Também colaboro em código aberto:",
			"t-emp": "Frontend e design",
			"t-urb": "Proprietário",
			"t-gol": "Modelação 3D e Python",
			"t-moz": "Designer e ilustrador 3D",
			"t-nve": "Editor de vídeo e operador de câmara",
			"t-ms": "Vídeo, câmara e design",
			"t-afr": "Editor de vídeo e genéricos",
			"desde": "desde",
			"r-premio": "1.º lugar em Melhor Tecnologia e Inovação no Indigitous Beira 2020, com o C-YANGA.",
			"r-quem": "Trabalhei em projetos com o apoio de",
			"ver-apps": "Ver as apps",
			"ver-artes": "Ver as artes",
			"nhonga": "Um jogo de mundo aberto passado na Beira, em Unreal Engine 5. Tem trânsito, multidão, polícia e chuva. Está em desenvolvimento.",
			"h-artes": "Personagens e cenas 3D",
			"h-prod": "Outros produtos",
			"h-tools": "Ferramentas de jogos e 3D",
			"h-sites": "Sites",
			"h-perc": "Percurso",
			"h-stack": "Com que trabalho",
			"h-rec": "Prémio e parceiros",
		},
		en: {
			"art-learn-capa": "LearnWisdom, welcome",
			"ap-learn-capa": "Welcome",
			"art-ia": "No artwork on this page was generated with AI.",
			"art-enredo-missao": "Enredo, mission editor",
			"art-fonte-leitura": "Fonte da Vida, reading with audio, 2026",
			"art-fonte-leitura-escuro": "Fonte da Vida, dark theme, 2026",
			"ap-fonte-leitura": "Reading with audio",
			"art-fonte-devocional": "Fonte da Vida, devotional",
			"art-drap-editor": "DrapCoding, page editor",
			"art-kukura-doacoes": "Kukura, donations",
			"art-kukura-jornada": "Kukura, journey",
			"art-metahuman": "MetaHuman made with GenesisBridge. The motion is by Epic Games.",
			"v-pause": "Pause video",
			"w-equip": "Empoderando Moçambique",
			"w-cohen": "Handmade woodwork, United States",
			"w-caper": "Law firm, Brazil, 2024",
			"s-dev": "Code",
			"s-design": "Design",
			"s-3d": "3D and video",
			"l-bridge": "Takes Daz characters to MetaHuman in Unreal",
			"l-gear": "Edits clothing in Blender and sends it back to the Unreal game",
			"l-kyno": "Motion capture with a Godot interface",
			"l-ce": "Generates textures, art and lettering on your own computer",
			"l-nooso": "A launcher and a file manager for Android",
			"bio": "I make apps, games and the tools I build them with. Frontend, design and 3D in Mozambique, for more than 14 years.",
			"art-retrato-lenco": "Portrait with headscarf",
			"art-retrato-trancas": "Portrait with braids",
			"art-perfil-2": "Profile with dreadlocks",
			"art-perfil-1": "Profile",
			"art-retrato-sentado": "Seated young man",
			"art-figura-cidade": "Figure in the city",
			"art-personagem-crianca": "Child character",
			"a-3d": "3D portraits and characters",
			"art-carro": "Car in a parking lot",
			"art-bicicleta": "Bike trick",
			"art-danca": "Street dance",
			"art-retrato-anim": "Animated portrait",
			"art-carrinha-anim": "Orange pickup",
			"art-urbanzone-motion": "UrbanZone, motion, 2011",
			"a-scene": "Scenes and animation",
			"art-nhamas-bar": "Nhama's Bar, façade",
			"art-maliha": "Maliha, 3D signage, 2023",
			"art-carrinha": "Vehicle branding, 2022",
			"art-lales": "Lales Fashion, logo, 2022",
			"art-fams-app": "FAMS, field app, 2022",
			"art-ovoflow-app": "OvoFlow, egg sales app, 2023",
			"art-sbl-app": "SBL Supermarkets, shopping app, 2022",
			"art-perpi-catalogo": "Perpi, catalogue, 2025",
			"art-perpi-produto": "Perpi, product, 2025",
			"art-perpi-carrinho": "Perpi, cart, 2025",
			"art-kukura-recursos": "Kukura, resources in dark theme, 2025",
			"art-kukura-login": "Kukura, sign in, 2025",
			"art-fams-painel": "FAMS, dashboard",
			"art-ovoflow-marca": "OvoFlow, identity, 2023",
			"art-union-trading": "Union Trading, truck branding, 2022",
			"art-juris-folheto": "Juris, flyer, 2021",
			"art-rollup-empoderando": "Empoderando Moçambique, roll-up banner, 2023",
			"art-rollup-solucoes": "Empoderando Moçambique, solutions, 2023",
			"art-urbanzone": "UrbanZone, logo, 2022",
			"a-brand": "Brands and spaces",
			"v-prev": "Previous",
			"v-close": "Close",
			"v-next": "Next",
			"art-retrato-folhas": "Portrait among leaves",
			"art-retrato-turbante": "Portrait with turban",
			"art-retrato-olhar": "Portrait, skin study",
			"art-figura-jardim": "Figure in the garden",
			"art-homem-rua": "Leaning man",
			"art-uz-personagem": "UrbanZone character",
			"art-carro-viaduto": "Car under the overpass",
			"art-autocarro-2011": "On top of the bus",
			"art-ghousia-noite": "Farmácia Ghousia, signage at night, 2022",
			"art-manna": "Manna Software, logo",
			"art-c-pres": "C-Pres, logo",
			"art-greenmoz": "GreenMoz, roll-up",
			"art-hack4life": "Hack4Life, poster, 2024",
			"art-fina-flor": "Fina Flor, flyer, 2023",
			"a-ui": "Apps and interfaces",
			"art-juris-app": "Juris, app",
			"art-recall-ui": "reCall, interface, 2022",
			"art-recall-capa": "reCall, store cover, 2023",
			"art-doar": "Doar para Transformar, prototype",
			"a-proc": "Process",
			"art-leao-malha": "Lion, wireframe, 2025",
			"art-leao-cabeca": "Lion, materials, 2025",
			"art-leao-corpo": "Lion, full body, 2025",
			"art-blender-2016": "Car in Blender, 2016",
			"art-escultura-2013": "Digital sculpting, 2013",
			"art-sub": "App interfaces, 3D characters, animation and brands. Click an image to see it larger.",
			"ap-dica": "Drag to rotate",
			"ap-cv": "Download CV",
			"ap-end": "Shall we talk?",
			"ap-end-p": "This page is HTML, CSS and JavaScript, with no frameworks. The code is open.",
			"ap-mail": "Send an email",
			"ap-code": "View the code",
			"ap-port": "Full portfolio",
			"nav-apps": "Apps",
			"ap-nterra": "The game of STOP for bars, churches and events. Everyone answers on their phone, the TV shows the match and a tablet runs it all, in real time and without internet.",
			"ap-nterra-rodada": "Round",
			"ap-nterra-resultado": "Results",
			"ap-nterra-tv": "TV screen",
			"ap-juris": "Mozambican law explained in plain language, in text and audio. Used by more than 20,000 people.",
			"ap-juris-inicio": "Home",
			"ap-kukura": "Connects associations with the people who want to support them: causes, donations and a guided path for each organisation to grow.",
			"ap-kukura-causas": "Causes",
			"ap-kukura-doacoes": "Donations",
			"ap-kukura-jornada": "Journey",
			"ap-fonte": "The Bible in audio with synchronised text, in African languages. It keeps working without internet.",
			"ap-fonte-inicio": "Home",
			"ap-fonte-livros": "Books",
			"ap-fonte-devocional": "Devotional",
			"ap-learn": "Learn English by listening. The text follows the voice, and tapping a word shows what it means.",
			"ap-learn-ler": "Read and listen",
			"ap-learn-licoes": "Lessons",
			"ap-fams": "Management of farmers and field agents. In the field, production areas are marked on a map. The office uses the desktop version.",
			"ap-fams-entrada": "Phone",
			"ap-fams-mapa": "Map",
			"ap-fams-desktop": "Desktop",
			"ap-salmodia": "The Bible in song, with a cassette tape as the player. In development.",
			"ap-salmodia-entrada": "Welcome",
			"ap-salmodia-livros": "Books",
			"ap-kaia": "Draw a street and the city grows around it: buildings, pavements, rivers and bridges, in 3D. The maps come out ready for games.",
			"ap-kaia-cidade": "City",
			"ap-kaia-desenho": "Drawing",
			"ap-kaia-rua": "Street",
			"ap-enredo": "Write the missions of a game without coding. Each mission is a list of steps, and the story links them together.",
			"ap-enredo-missao": "Mission",
			"ap-enredo-historia": "Story",
			"ap-drap": "A visual page editor that works offline. Drag in blocks from Bootstrap, Material, Ionic or Tailwind and export the code.",
			"ap-drap-editor": "Editor",
			"ap-juris-papel": "Design and frontend by me, in a team with Empoderando Moçambique, who build the backend.",
			"ap-fonte-papel": "Design and frontend by me, in a team with Empoderando Moçambique, who build the backend.",
			"ap-learn-papel": "Design and frontend by me, in a team with Empoderando Moçambique, who build the backend.",
			"ap-kukura-papel": "Design and frontend by me, in a team with Empoderando Moçambique, who build the backend.",
			"ap-fams-papel": "Design and frontend by me, in a team with Empoderando Moçambique, who build the backend.",
			"ap-nterra-papel": "Design and code by me.",
			"ap-kaia-papel": "Design and code by me.",
			"ap-enredo-papel": "Design and code by me.",
			"ap-salmodia-papel": "Design and code by me.",
			"ap-drap-papel": "Design and code by me, built on GrapesJS. It began from a small public example on GitHub.",
			"nav-inicio": "Home",
			"nav-artes": "Art",
			"nav-contacto": "Contact",
			"ap-h1": "Apps by Paulo de Araújo Rosa",
			"ap-kaia-site": "Kaia website",
			"p-dondo": "Official city portal",
			"p-abastece": "Where to find fuel, in real time",
			"p-semmo": "Mozambique medical emergency system",
			"p-doamoz": "Donations for healthcare",
			"p-perpi": "Online shopping, with MZ-Coders",
			"p-manna": "Management for hospitality and tourism",
			"p-cyanga": "From 2020, now part of Fonte da Vida",
			"p-tambem": "I also helped on Aidai, Geenetech and Recall",
			"w-fonte": "App website",
			"w-learn": "App website",
			"w-juris": "App website",
			"os": "I also contribute to open source:",
			"t-emp": "Frontend and design",
			"t-urb": "Owner",
			"t-gol": "3D modelling and Python",
			"t-moz": "Designer and 3D illustrator",
			"t-nve": "Video editor and camera operator",
			"t-ms": "Video, camera and design",
			"t-afr": "Video and title editor",
			"desde": "since",
			"r-premio": "1st place for Best Technology and Innovation at Indigitous Beira 2020, with C-YANGA.",
			"r-quem": "I have worked on projects supported by",
			"ver-apps": "See the apps",
			"ver-artes": "See the art",
			"nhonga": "An open world game set in Beira, in Unreal Engine 5. It has traffic, crowds, police and rain. In development.",
			"h-artes": "3D characters and scenes",
			"h-prod": "Other products",
			"h-tools": "Game and 3D tools",
			"h-sites": "Websites",
			"h-perc": "Career",
			"h-stack": "What I work with",
			"h-rec": "Award and partners",
		},
	};

	const LANG_KEY = "paullorosa.lang";

	function applyLang(lang) {
		const dict = STRINGS[lang] || STRINGS.pt;
		document.documentElement.setAttribute("lang", lang);
		document.documentElement.setAttribute("data-lang", lang);
		document.querySelectorAll("[data-i18n]").forEach((el) => {
			const key = el.getAttribute("data-i18n");
			if (dict[key] != null) el.textContent = dict[key];
		});
		try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
	}

	function initLang() {
		let stored = null;
		try { stored = localStorage.getItem(LANG_KEY); } catch (_) {}
		const browser = (navigator.language || "pt").slice(0, 2).toLowerCase();
		const lang = stored || (browser === "en" ? "en" : "pt");
		applyLang(lang);

		const btn = document.getElementById("lang-toggle");
		if (btn) {
			btn.addEventListener("click", () => {
				const next = document.documentElement.getAttribute("data-lang") === "pt" ? "en" : "pt";
				applyLang(next);
			});
		}
	}

	/* ---------- Visor de imagens (artes.html) ---------- */

	function initVisor() {
		const visor = document.getElementById("visor");
		if (!visor) return;
		const links = [...document.querySelectorAll(".art-grid a")];
		const img = visor.querySelector("img"), video = visor.querySelector("video");
		let n = 0;
		const mostrar = (i) => {
			n = (i + links.length) % links.length;
			const filme = links[n].href.endsWith(".mp4");
			img.hidden = filme;
			video.hidden = !filme;
			if (filme) { const v = links[n].querySelector("video"); video.style.setProperty("--r", v.width / v.height); video.src = v.src; video.play().catch(() => {}); }
			else { video.pause(); img.src = links[n].href; }
			const nome = links[n].textContent.trim();
			img.alt = nome;
			visor.setAttribute("aria-label", nome);
			video.setAttribute("aria-label", nome);
			visor.querySelector("p").textContent = links[n].querySelector("span:not(.so-leitor)")?.textContent ?? "";
			visor.querySelector(".conta").textContent = `${n + 1} / ${links.length}`;
		};
		links.forEach((a, i) => a.addEventListener("click", (ev) => {
			if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
			ev.preventDefault();
			mostrar(i);
			visor.showModal();
		}));
		visor.addEventListener("click", (ev) => {
			const v = ev.target.closest("button")?.dataset.v;
			if (v === "0" || ev.target === visor) visor.close();
			else if (v) mostrar(n + Number(v));
		});
		visor.addEventListener("close", () => video.pause());
		visor.addEventListener("keydown", (ev) => {
			if (ev.key === "ArrowLeft") mostrar(n - 1);
			if (ev.key === "ArrowRight") mostrar(n + 1);
		});
	}

	/* Os vídeos da grelha tocam enquanto estão à vista; o botão pára-os. Com movimento reduzido começam parados. */
	document.querySelectorAll(".filme").forEach((li) => {
		const filme = li.querySelector("video"), botao = li.querySelector("button");
		let parado = matchMedia("(prefers-reduced-motion: reduce)").matches, visivel = false;
		const acertar = () => {
			botao.setAttribute("aria-pressed", parado);
			if (visivel && !parado) filme.play().catch(() => {});
			else filme.pause();
		};
		botao.addEventListener("click", () => { parado = !parado; acertar(); });
		new IntersectionObserver(([e]) => { visivel = e.isIntersecting; acertar(); }, { threshold: .4 }).observe(filme);
	});

	initLang();
	initVisor();
})();
