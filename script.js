
const COLOR_OPTIONS = ['Azul', 'Vermelha', 'Amarelo', 'Personalizada'];

const PRODUCTS = [
    {
        id: 'caixa-corporativa',
        name: 'Caixa Corporativa',
        category: 'Corporativas',
        price: 180.00,
        size: '25 × 25 × 7,5 cm',
        hasRibbon: false,
        image: './img/caixacorporativo1.jpg',
        media: [
            {
                type: 'image',
                src: './img/caixacorporativo1.jpg',
                alt: 'Caixa Corporativa aberta com nichos sob medida'
            },
            {
                type: 'image',
                src: './img/caixacorporativo3.jpg',
                alt: 'Tampa da Caixa Corporativa com logo personalizada em dourado'
            },
            {
                type: 'image',
                src: './img/caixacorporativo2.jpg',
                alt: 'Detalhe interno do berço sob medida da Caixa Corporativa'
            },
            {
                type: 'video',
                src: './img/caixacorporativo4.mp4',
                poster: './img/caixacorporativo2.jpg',
                alt: 'Vídeo da Caixa Corporativa'
            }
        ],
        shortDesc: 'Caixa rígida personalizada com logo em dourado e berço interno sob medida para brindes, entrega de chaves e presentes corporativos.',
        fullDesc: 'Ideal para ações corporativas, kits de boas-vindas e entrega de chaves. Produzida em cartonagem rígida com acabamento fosco sofisticado, tampa com aplicação de logo em dourado e berço interno com divisórias sob medida para acomodar bebida, chaveiro e mimos com elegância.',
        details: 'Medida: 25 × 25 × 7,5 cm · Sem laço · Cartonagem rígida com berço interno sob medida · Personalização com a logo da sua empresa.'
    },
    {
        id: 'caixa-trufas',
        name: 'Caixa Trufas',
        category: 'Presentes',
        price: 15.00,
        size: '9 × 9 × 5 cm',
        hasRibbon: true,
        image: './img/caixatrufa1.jpg',
        media: [
            {
                type: 'image',
                src: './img/caixatrufa1.jpg',
                alt: 'Caixa Trufas com laço de cetim delicado e flores secas'
            },
            {
                type: 'image',
                src: './img/caixatrufa2.jpg',
                alt: 'Caixa Trufas azul com laço de organza e cetim'
            },
            {
                type: 'video',
                src: './img/caixatrufa3.mp4',
                poster: './img/caixatrufa2.jpg',
                alt: 'Vídeo mostrando o interior da Caixa Trufas com 4 bombons'
            }
        ],
        shortDesc: 'Caixa rígida com tampa articulada e laço delicado, ideal para acomodar até 4 trufas ou bombons com charme.',
        fullDesc: 'Perfeita para lembrancinhas, presentes corporativos e datas especiais. Produzida em cartonagem rígida com acabamento fosco e laço delicado, acomoda com perfeição até 4 trufas ou bombons (como Ferrero Rocher).',
        details: 'Medida: 9 × 9 × 5 cm · Com laço incluso · Acomoda até 4 trufas ou bombons · Cores sob consulta.'
    },
    {
        id: 'cesta',
        name: 'Cesta',
        category: 'Cestas',
        price: 280.00,
        size: '30 × 22 × 10 cm',
        hasRibbon: false,
        image: './img/caixacesta2.jpg',
        media: [
            {
                type: 'image',
                src: './img/caixacesta2.jpg',
                alt: 'Cestas Capim Dourado nas cores vermelha e azul com alças caramelo'
            },
            {
                type: 'image',
                src: './img/caixacesta3.jpg',
                alt: 'Cesta azul-marinho com alça de couro sintético e orquídea'
            },
            {
                type: 'image',
                src: './img/caixacesta5.jpg',
                alt: 'Cesta vermelha com alças caramelo e latas de presente'
            },
            {
                type: 'image',
                src: './img/caixacesta1.jpeg',
                alt: 'Detalhe da alça com rebites metálicos na Cesta azul'
            },
            {
                type: 'image',
                src: './img/caixacesta4.jpg',
                alt: 'Detalhe superior da Cesta vermelha recheada'
            },
            {
                type: 'video',
                src: './img/caixacesta6.mp4',
                poster: './img/caixacesta3.jpg',
                alt: 'Vídeo da Cesta — ângulo 1'
            },
            {
                type: 'video',
                src: './img/caixacesta7.mp4',
                poster: './img/caixacesta5.jpg',
                alt: 'Vídeo da Cesta — ângulo 2'
            },
            {
                type: 'video',
                src: './img/caixacesta8.mp4',
                poster: './img/caixacesta2.jpg',
                alt: 'Vídeo da Cesta — ângulo 3'
            }
        ],
        shortDesc: 'Cesta rígida espaçosa com alças em tom caramelo e rebites metálicos, perfeita para presentes completos, flores e café da manhã.',
        fullDesc: 'Nossa Cesta une estrutura firme em cartonagem rígida, acabamento fosco elegante e alças laterais em tom caramelo com rebites metálicos. Ideal para compor cestas afetivas de café da manhã, orquídeas, doces, latas e kits especiais.',
        details: 'Medida: 30 × 22 × 10 cm · Sem laço · Com alças caramelo e rebites metálicos · Cores sob consulta.'
    },
    {
        id: 'caixa-vinho',
        name: 'Caixa Vinho',
        category: 'Presentes',
        price: 35.00,
        size: '21 × 8,5 × 8,5 cm',
        hasRibbon: false,
        image: './img/caixavinho4.jpg',
        media: [
            {
                type: 'image',
                src: './img/caixavinho4.jpg',
                alt: 'Caixa Vinho com alça caramelo e logo dourada personalizada'
            },
            {
                type: 'image',
                src: './img/caixavinho2.jpg',
                alt: 'Caixa Vinho sendo segurada pela alça ao lado da garrafa'
            },
            {
                type: 'image',
                src: './img/caixavinho1.jpeg',
                alt: 'Detalhe da aplicação da logo em dourado na Caixa Vinho'
            },
            {
                type: 'image',
                src: './img/caixavinho3.jpg',
                alt: 'Caixa Vinho vista frontal com alça e garrafa'
            },
            {
                type: 'video',
                src: './img/caixavinho5.mp4',
                poster: './img/caixavinho4.jpg',
                alt: 'Vídeo da Caixa Vinho'
            }
        ],
        shortDesc: 'Caixa rígida vertical para garrafa de vinho, com alça caramelo, rebites metálicos e personalização em dourado.',
        fullDesc: 'Pensada para transformar a entrega de vinhos em um presente marcante e sofisticado. Produzida em cartonagem rígida com acabamento fosco, alça resistente em tom caramelo com rebites e opção de aplicação da sua logo em dourado.',
        details: 'Medida: 21 × 8,5 × 8,5 cm · Sem laço · Com alça caramelo e rebites · Personalizável com logo.'
    },
    {
        id: 'caixa-sempre-viva',
        name: 'Caixa Sempre Viva',
        category: 'Presentes',
        price: 18.00,
        size: '10 × 8 × 4 cm',
        hasRibbon: false,
        image: './img/caixasempreviva1.jpg',
        media: [
            {
                type: 'image',
                src: './img/caixasempreviva1.jpg',
                alt: 'Caixa Sempre Viva com elástico dourado e raminho de flores'
            },
            {
                type: 'image',
                src: './img/caixasempreviva2.jpg',
                alt: 'Caixas Sempre Viva em tom terracota com elástico dourado'
            },
            {
                type: 'image',
                src: './img/caixasempreviva3.jpg',
                alt: 'Detalhe das flores sempre-vivas e elástico dourado na tampa'
            },
            {
                type: 'video',
                src: './img/caixasempreviva4.mp4',
                poster: './img/caixasempreviva1.jpg',
                alt: 'Vídeo da Caixa Sempre Viva'
            }
        ],
        shortDesc: 'Caixa delicada com tampa articulada, finalizada com elástico dourado e mini raminho natural de flores sempre-vivas.',
        fullDesc: 'Um mimo encantador para lembrancinhas de casamento, batizado, eventos e presentes afetivos. Feita em cartonagem rígida com acabamento fosco, acompanha elástico dourado e raminho natural de flores sempre-vivas na tampa.',
        details: 'Medida: 10 × 8 × 4 cm · Acompanha elástico dourado e flor sempre-viva (padrão do modelo).'
    }
];

const CART_KEY = 'capim_dourado_sacola_v4';
const FAV_KEY = 'capim_dourado_favs_v2';
// Coloque seu número com DDI + DDD (ex: '5511999999999').
// Se ficar vazio, abre o WhatsApp para escolher o contato.
const WHATSAPP_NUMBER = '553197694367';

const formatBRL = (value) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const normalizeText = (text) =>
    text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

const escapeHTML = (text) =>
    text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

let cart = loadJSON(CART_KEY, []);
let favorites = loadJSON(FAV_KEY, []);
let currentCategory = 'Todos';
let searchQuery = '';
let sortMode = 'featured';
let modalProduct = null;
let modalQty = 1;
let modalBoxColor = 'Azul';
let modalRibbon = 'Azul';
let modalMediaList = [];
let modalMediaIndex = 0;

function loadJSON(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
}

function saveJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        /* ignore storage restrictions */
    }
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2400);
}

/* =========================================================
   Header scroll, scroll spy & menu mobile
   ========================================================= */
function initHeader() {
    const header = document.querySelector('.site-header');
    const toggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    const onScroll = () => {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            toggle.classList.toggle('open', isOpen);
            toggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                toggle.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Scroll spy nas seções da home
    const sections = ['inicio', 'produtos', 'nossa-arte']
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    if (sections.length && 'IntersectionObserver' in window) {
        const spy = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const targetHref = `#${entry.target.id}`;
                    document.querySelectorAll('.nav-link[href^="#"]').forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('href') === targetHref);
                    });
                });
            },
            { rootMargin: '-35% 0px -55% 0px' }
        );
        sections.forEach((sec) => spy.observe(sec));
    }
}

/* =========================================================
   Favoritos
   ========================================================= */
function updateFavCount() {
    const favCountEl = document.getElementById('favCount');
    if (favCountEl) favCountEl.textContent = String(favorites.length);
}

function toggleFavorite(productId) {
    const exists = favorites.includes(productId);
    if (exists) {
        favorites = favorites.filter((id) => id !== productId);
        showToast('Removida dos favoritos');
    } else {
        favorites.push(productId);
        showToast('Salva nos favoritos ♥');
    }
    saveJSON(FAV_KEY, favorites);
    updateFavCount();
    renderProducts();
}

/* =========================================================
   Renderização do catálogo, filtros, busca & ordenação
   ========================================================= */
function getFilteredProducts() {
    const q = normalizeText(searchQuery.trim());

    let list = PRODUCTS.filter((p) => {
        if (currentCategory === 'Favoritos' && !favorites.includes(p.id)) {
            return false;
        }
        if (
            currentCategory !== 'Todos' &&
            currentCategory !== 'Favoritos' &&
            p.category !== currentCategory
        ) {
            return false;
        }
        if (q) {
            const haystack = normalizeText(`${p.name} ${p.category} ${p.shortDesc} ${p.fullDesc}`);
            if (!haystack.includes(q)) return false;
        }
        return true;
    });

    if (sortMode === 'price-asc') {
        list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
        list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortMode === 'name') {
        list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    }

    return list;
}

function attachCardTilt(grid) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    grid.querySelectorAll('.product-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(700px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const resultsCount = document.getElementById('resultsCount');
    if (!grid) return;

    const list = getFilteredProducts();

    if (resultsCount) {
        resultsCount.textContent =
            list.length === 1 ? '1 caixa' : `${list.length} caixas`;
    }

    if (!list.length) {
        grid.classList.remove('single-item', 'two-items');
        const isFavEmpty = currentCategory === 'Favoritos';
        grid.innerHTML = `
            <div class="empty-state">
                <h3>${isFavEmpty ? 'Nenhuma caixa favoritada ainda' : 'Nenhuma caixa encontrada'}</h3>
                <p>${
                    isFavEmpty
                        ? 'Clique no coração de uma caixa para salvar suas preferidas aqui.'
                        : 'Tente buscar por outra palavra ou limpar os filtros.'
                }</p>
                <button type="button" class="btn btn-soft" id="resetFiltersBtn">Ver todas as caixas</button>
            </div>
        `;
        document.getElementById('resetFiltersBtn')?.addEventListener('click', resetFilters);
        return;
    }

    grid.classList.toggle('single-item', list.length === 1);
    grid.classList.toggle('two-items', list.length === 2);

    grid.innerHTML = list
        .map((product) => {
            const isFav = favorites.includes(product.id);
            const media = product.media || [];
            const photoCount = media.filter((m) => m.type === 'image').length;
            const videoCount = media.filter((m) => m.type === 'video').length;
            const mediaLabelParts = [];
            if (photoCount) mediaLabelParts.push(`${photoCount} ${photoCount === 1 ? 'foto' : 'fotos'}`);
            if (videoCount) mediaLabelParts.push(`${videoCount} ${videoCount === 1 ? 'vídeo' : 'vídeos'}`);
            return `
        <article class="product-card reveal visible">
            <div class="product-media">
                <span class="product-tag">${product.category}</span>
                <button class="fav-btn ${isFav ? 'is-fav' : ''}" type="button" data-fav="${product.id}" aria-label="${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}" title="${isFav ? 'Remover dos favoritos' : 'Favoritar'}">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                    </svg>
                </button>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="quick-add" type="button" data-quick-add="${product.id}" aria-label="Adicionar ${product.name} à sacola" title="Adicionar rápido à sacola">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14"/>
                    </svg>
                </button>
            </div>
            <div class="product-body">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.shortDesc}</p>
                ${
                    product.size || mediaLabelParts.length
                        ? `<div class="product-meta-pills">
                            ${product.size ? `<span class="meta-pill">${product.size}</span>` : ''}
                            ${mediaLabelParts.length ? `<span class="meta-pill">${mediaLabelParts.join(' · ')}</span>` : ''}
                           </div>`
                        : ''
                }
                <div class="product-footer">
                    <span class="product-price">${formatBRL(product.price)}</span>
                    <button class="product-link" type="button" data-open-product="${product.id}">Ver fotos e vídeo</button>
                </div>
            </div>
        </article>
    `;
        })
        .join('');

    grid.querySelectorAll('[data-open-product]').forEach((btn) => {
        btn.addEventListener('click', () => openProductModal(btn.dataset.openProduct));
    });

    grid.querySelectorAll('[data-quick-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const prod = PRODUCTS.find((p) => p.id === btn.dataset.quickAdd);
            const ribbonVal = prod && prod.hasRibbon ? 'Azul' : null;
            addToCart(btn.dataset.quickAdd, 1, 'Azul', ribbonVal, '');
            showToast('Adicionada à sacola ✨');
        });
    });

    grid.querySelectorAll('[data-fav]').forEach((btn) => {
        btn.addEventListener('click', () => toggleFavorite(btn.dataset.fav));
    });

    attachCardTilt(grid);
}

function resetFilters() {
    currentCategory = 'Todos';
    searchQuery = '';
    sortMode = 'featured';
    const searchInput = document.getElementById('searchInput');
    const clearSearch = document.getElementById('clearSearch');
    const sortSelect = document.getElementById('sortSelect');
    if (searchInput) searchInput.value = '';
    if (clearSearch) clearSearch.hidden = true;
    if (sortSelect) sortSelect.value = 'featured';
    document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.category === 'Todos');
    });
    renderProducts();
}

function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderProducts();
        });
    });

    const searchInput = document.getElementById('searchInput');
    const clearSearch = document.getElementById('clearSearch');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            searchQuery = searchInput.value;
            if (clearSearch) clearSearch.hidden = !searchQuery;
            renderProducts();
        });
    }
    clearSearch?.addEventListener('click', () => {
        searchQuery = '';
        if (searchInput) {
            searchInput.value = '';
            searchInput.focus();
        }
        clearSearch.hidden = true;
        renderProducts();
    });

    const sortSelect = document.getElementById('sortSelect');
    sortSelect?.addEventListener('change', () => {
        sortMode = sortSelect.value;
        renderProducts();
    });
}

/* =========================================================
   Modal de detalhes do produto + galeria (fotos e vídeo)
   ========================================================= */
function stopModalVideo() {
    const video = document.getElementById('modalVideo');
    if (video) {
        video.pause();
        video.currentTime = 0;
    }
}

function setModalSlide(index) {
    if (!modalMediaList.length) return;
    modalMediaIndex = (index + modalMediaList.length) % modalMediaList.length;
    const current = modalMediaList[modalMediaIndex];

    const img = document.getElementById('modalImage');
    const video = document.getElementById('modalVideo');
    if (!img || !video) return;

    stopModalVideo();

    if (current.type === 'video') {
        img.hidden = true;
        video.hidden = false;
        if (video.getAttribute('src') !== current.src) {
            video.setAttribute('src', current.src);
        }
        if (current.poster) video.setAttribute('poster', current.poster);
    } else {
        video.hidden = true;
        img.hidden = false;
        img.src = current.src;
        img.alt = current.alt || modalProduct?.name || '';
    }

    document.querySelectorAll('.thumb-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i === modalMediaIndex);
    });
}

function renderModalThumbs() {
    const thumbs = document.getElementById('modalThumbs');
    const prevBtn = document.getElementById('galleryPrev');
    const nextBtn = document.getElementById('galleryNext');
    if (!thumbs) return;

    const hasMultiple = modalMediaList.length > 1;
    if (prevBtn) prevBtn.hidden = !hasMultiple;
    if (nextBtn) nextBtn.hidden = !hasMultiple;
    thumbs.hidden = !hasMultiple;

    if (!hasMultiple) {
        thumbs.innerHTML = '';
        return;
    }

    thumbs.innerHTML = modalMediaList
        .map((item, idx) => {
            if (item.type === 'video') {
                return `
                    <button type="button" class="thumb-btn ${idx === 0 ? 'active' : ''}" data-thumb="${idx}" aria-label="Ver vídeo do produto">
                        <img src="${item.poster || modalProduct?.image || ''}" alt="">
                        <span class="thumb-play" aria-hidden="true">▶</span>
                    </button>
                `;
            }
            return `
                <button type="button" class="thumb-btn ${idx === 0 ? 'active' : ''}" data-thumb="${idx}" aria-label="Ver foto ${idx + 1}">
                    <img src="${item.src}" alt="">
                </button>
            `;
        })
        .join('');

    thumbs.querySelectorAll('[data-thumb]').forEach((btn) => {
        btn.addEventListener('click', () => setModalSlide(Number(btn.dataset.thumb)));
    });
}

function syncColorOptionUI() {
    const boxLabel = document.getElementById('selectedBoxColorName');
    const boxHint = document.getElementById('boxCustomHint');
    if (boxLabel) boxLabel.textContent = modalBoxColor;
    if (boxHint) boxHint.hidden = modalBoxColor !== 'Personalizada';
    document.querySelectorAll('[data-box-color]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.boxColor === modalBoxColor);
    });

    const ribbonWrap = document.getElementById('ribbonColorOption');
    const ribbonLabel = document.getElementById('selectedRibbonName');
    const ribbonHint = document.getElementById('ribbonCustomHint');
    const showRibbon = Boolean(modalProduct && modalProduct.hasRibbon);
    if (ribbonWrap) ribbonWrap.hidden = !showRibbon;
    if (ribbonLabel) ribbonLabel.textContent = modalRibbon;
    if (ribbonHint) ribbonHint.hidden = !showRibbon || modalRibbon !== 'Personalizada';
    document.querySelectorAll('[data-ribbon]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.ribbon === modalRibbon);
    });
}

function openProductModal(productId) {
    const backdrop = document.getElementById('productModal');
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!backdrop || !product) return;

    modalProduct = product;
    modalQty = 1;
    modalBoxColor = 'Azul';
    modalRibbon = product.hasRibbon ? 'Azul' : null;
    modalMediaList =
        product.media && product.media.length
            ? product.media
            : [{ type: 'image', src: product.image, alt: product.name }];
    modalMediaIndex = 0;

    renderModalThumbs();
    setModalSlide(0);

    document.getElementById('modalCategory').textContent = product.category;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = formatBRL(product.price);
    document.getElementById('modalDesc').textContent = product.fullDesc;
    document.getElementById('modalDetails').textContent = product.details;
    document.getElementById('modalQtyValue').textContent = String(modalQty);

    syncColorOptionUI();
    const noteInput = document.getElementById('modalNote');
    if (noteInput) noteInput.value = '';

    backdrop.scrollTop = 0;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const backdrop = document.getElementById('productModal');
    if (!backdrop) return;
    stopModalVideo();
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function initModal() {
    const backdrop = document.getElementById('productModal');
    if (!backdrop) return;

    document.getElementById('modalClose')?.addEventListener('click', closeProductModal);
    document.getElementById('galleryPrev')?.addEventListener('click', () => setModalSlide(modalMediaIndex - 1));
    document.getElementById('galleryNext')?.addEventListener('click', () => setModalSlide(modalMediaIndex + 1));
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeProductModal();
    });

    document.querySelectorAll('[data-box-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
            modalBoxColor = btn.dataset.boxColor;
            syncColorOptionUI();
        });
    });

    document.querySelectorAll('[data-ribbon]').forEach((btn) => {
        btn.addEventListener('click', () => {
            modalRibbon = btn.dataset.ribbon;
            syncColorOptionUI();
        });
    });

    document.getElementById('modalQtyMinus')?.addEventListener('click', () => {
        if (modalQty > 1) {
            modalQty -= 1;
            document.getElementById('modalQtyValue').textContent = String(modalQty);
        }
    });

    document.getElementById('modalQtyPlus')?.addEventListener('click', () => {
        modalQty += 1;
        document.getElementById('modalQtyValue').textContent = String(modalQty);
    });

    document.getElementById('modalAddBtn')?.addEventListener('click', () => {
        if (!modalProduct) return;
        const note = (document.getElementById('modalNote')?.value || '').trim();
        const ribbonVal = modalProduct.hasRibbon ? modalRibbon : null;
        addToCart(modalProduct.id, modalQty, modalBoxColor, ribbonVal, note);
        closeProductModal();
        openCartDrawer();
        showToast(`${modalQty}x ${modalProduct.name} na sacola`);
    });
}

/* =========================================================
   Sacola lateral
   ========================================================= */
function makeCartKey(productId, boxColor, ribbon, note) {
    return `${productId}__${boxColor || 'Azul'}__${ribbon || 'sem-laco'}__${note || ''}`;
}

function addToCart(productId, qty = 1, boxColor = 'Azul', ribbon = null, note = '') {
    const key = makeCartKey(productId, boxColor, ribbon, note);
    const existing = cart.find((item) => item.key === key);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ key, id: productId, qty, boxColor, ribbon, note });
    }
    saveJSON(CART_KEY, cart);
    renderCart();
}

function updateCartQty(itemKey, delta) {
    const item = cart.find((i) => i.key === itemKey);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter((i) => i.key !== itemKey);
    }
    saveJSON(CART_KEY, cart);
    renderCart();
}

function removeFromCart(itemKey) {
    cart = cart.filter((i) => i.key !== itemKey);
    saveJSON(CART_KEY, cart);
    renderCart();
}

function formatColorLabel(color) {
    return color === 'Personalizada' ? 'Personalizada (informar no WhatsApp)' : color;
}

function renderCart() {
    const badge = document.getElementById('cartBadge');
    const body = document.getElementById('drawerBody');
    const subtotalEl = document.getElementById('cartSubtotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const clearBtn = document.getElementById('clearCartBtn');

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    if (badge) badge.textContent = String(totalItems);

    if (!body || !subtotalEl) return;

    if (!cart.length) {
        body.innerHTML = `
            <div class="drawer-empty">
                <p>Sua sacola está vazia</p>
                <span>Explore nossa coleção de caixas para encontrar o modelo ideal.</span>
            </div>
        `;
        subtotalEl.textContent = formatBRL(0);
        if (checkoutBtn) checkoutBtn.disabled = true;
        if (whatsappBtn) whatsappBtn.disabled = true;
        if (clearBtn) clearBtn.hidden = true;
        return;
    }

    let total = 0;
    body.innerHTML = cart
        .map((item) => {
            const product = PRODUCTS.find((p) => p.id === item.id);
            if (!product) return '';
            const itemTotal = product.price * item.qty;
            const boxColor = item.boxColor || 'Azul';
            const metaLines = [`Caixa: ${escapeHTML(formatColorLabel(boxColor))}`];
            if (product.hasRibbon && item.ribbon) {
                metaLines.push(`Laço: ${escapeHTML(formatColorLabel(item.ribbon))}`);
            }
            if (item.note) {
                metaLines.push(`Cartão: "${escapeHTML(item.note)}"`);
            }
            total += itemTotal;
            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="cart-item-info">
                        <h4>${product.name}</h4>
                        <div class="cart-item-meta">${metaLines.join('<br>')}</div>
                        <div class="cart-item-price">${formatBRL(itemTotal)}</div>
                        <div class="cart-item-actions">
                            <div class="qty-control" style="transform: scale(0.9); transform-origin: left;">
                                <button type="button" data-cart-minus="${escapeHTML(item.key)}" aria-label="Diminuir">−</button>
                                <span>${item.qty}</span>
                                <button type="button" data-cart-plus="${escapeHTML(item.key)}" aria-label="Aumentar">+</button>
                            </div>
                            <button type="button" class="cart-remove" data-cart-remove="${escapeHTML(item.key)}">Remover</button>
                        </div>
                    </div>
                </div>
            `;
        })
        .join('');

    subtotalEl.textContent = formatBRL(total);
    if (checkoutBtn) checkoutBtn.disabled = false;
    if (whatsappBtn) whatsappBtn.disabled = false;
    if (clearBtn) clearBtn.hidden = false;

    body.querySelectorAll('[data-cart-minus]').forEach((btn) =>
        btn.addEventListener('click', () => updateCartQty(btn.dataset.cartMinus, -1))
    );
    body.querySelectorAll('[data-cart-plus]').forEach((btn) =>
        btn.addEventListener('click', () => updateCartQty(btn.dataset.cartPlus, 1))
    );
    body.querySelectorAll('[data-cart-remove]').forEach((btn) =>
        btn.addEventListener('click', () => removeFromCart(btn.dataset.cartRemove))
    );
}

function openCartDrawer() {
    document.getElementById('cartDrawer')?.classList.add('open');
    document.getElementById('drawerBackdrop')?.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    document.getElementById('cartDrawer')?.classList.remove('open');
    document.getElementById('drawerBackdrop')?.classList.remove('open');
    document.body.style.overflow = '';
}

function buildOrderSummary() {
    const lines = cart
        .map((item) => {
            const p = PRODUCTS.find((x) => x.id === item.id);
            if (!p) return '';
            const details = [`Caixa: ${formatColorLabel(item.boxColor || 'Azul')}`];
            if (p.hasRibbon && item.ribbon) {
                details.push(`Laço: ${formatColorLabel(item.ribbon)}`);
            }
            if (item.note) {
                details.push(`Cartão: "${item.note}"`);
            }
            return `${item.qty}x ${p.name} (${details.join(' | ')}) — ${formatBRL(p.price * item.qty)}`;
        })
        .filter(Boolean)
        .join('\n');
    const total = cart.reduce((sum, item) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        return sum + (p ? p.price * item.qty : 0);
    }, 0);
    return `Olá! Gostaria de encomendar na Capim Dourado:\n${lines}\nTotal: ${formatBRL(total)}`;
}

function initCartDrawer() {
    document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
    document.getElementById('drawerClose')?.addEventListener('click', closeCartDrawer);
    document.getElementById('drawerBackdrop')?.addEventListener('click', closeCartDrawer);

    document.getElementById('clearCartBtn')?.addEventListener('click', () => {
        cart = [];
        saveJSON(CART_KEY, cart);
        renderCart();
        showToast('Sacola limpa');
    });

    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
        if (!cart.length) return;
        const text = buildOrderSummary();
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(text).catch(() => {});
        }
        showToast('Resumo do pedido copiado!');
    });

    document.getElementById('whatsappBtn')?.addEventListener('click', () => {
        if (!cart.length) return;
        const text = encodeURIComponent(buildOrderSummary());
        const base = WHATSAPP_NUMBER
            ? `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`
            : 'https://wa.me/';
        window.open(`${base}?text=${text}`, '_blank', 'noopener,noreferrer');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProductModal();
            closeCartDrawer();
        }
    });
}

/* =========================================================
   FAQ Acordeão & Voltar ao Topo
   ========================================================= */
function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach((item) => {
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (!btn || !answer) return;

        btn.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            items.forEach((other) => {
                other.classList.remove('open');
                other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
                const otherAnswer = other.querySelector('.faq-answer');
                if (otherAnswer) otherAnswer.style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = `${answer.scrollHeight}px`;
            }
        });
    });
}

function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    const toggle = () => btn.classList.toggle('show', window.scrollY > 360);
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* =========================================================
   Newsletter & Scroll reveal
   ========================================================= */
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    const input = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterFeedback');
    if (!form || !input || !feedback) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = input.value.trim();
        if (!email) return;
        feedback.textContent = `Obrigada! Enviaremos novidades da estação para ${email}.`;
        form.reset();
        showToast('Inscrição realizada com carinho!');
    });
}

function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length || !('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initFilters();
    updateFavCount();
    renderProducts();
    initModal();
    initCartDrawer();
    renderCart();
    initFAQ();
    initBackToTop();
    initNewsletter();
    initReveal();
});
