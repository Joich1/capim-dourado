/* =========================================================
   Capim Dourado — Catálogo de Caixas, Modal & Sacola
   ========================================================= */

const PRODUCTS = [
    {
        id: 'caixa-laco-petala',
        name: 'Caixa Laço Pétala',
        category: 'Presentes',
        price: 32.00,
        image: './img/produto-1.svg',
        shortDesc: 'Caixa rígida blush com fita e laço dourado, ideal para presentes delicados.',
        fullDesc: 'Nossa caixa clássica em tom rosa pétala combina estrutura firme com fita de cetim dourada. Perfeita para lembranças, doces finos, kits de presente e datas especiais.',
        details: 'Medidas aproximadas: 20 × 20 × 10 cm · Papelão rígido revestido · Acompanha laço.'
    },
    {
        id: 'caixa-buque-aurora',
        name: 'Caixa Buquê Aurora',
        category: 'Presentes',
        price: 46.00,
        image: './img/produto-2.svg',
        shortDesc: 'Caixa retangular creme com laço rosé, pensada para flores, mimos e surpresas.',
        fullDesc: 'Desenvolvida para valorizar arranjos, cestas afetivas e kits especiais. A base baixa e estruturada mantém tudo no lugar com um acabamento leve e elegante.',
        details: 'Medidas aproximadas: 28 × 18 × 11 cm · Tampa removível · Fita de cetim rosé.'
    },
    {
        id: 'caixa-redonda-dourada',
        name: 'Caixa Redonda Dourada',
        category: 'Organizadoras',
        price: 38.00,
        image: './img/produto-3.svg',
        shortDesc: 'Caixa cilíndrica estilo chapeleira com detalhes em dourado e etiqueta minimalista.',
        fullDesc: 'Versátil e charmosa, funciona tanto como embalagem marcante quanto como caixa organizadora para decorar estantes, penteadeiras ou closets com suavidade.',
        details: 'Medidas aproximadas: 18 cm diâmetro × 16 cm altura · Friso dourado na base.'
    },
    {
        id: 'dupla-caixas-brisa',
        name: 'Dupla de Caixas Brisa',
        category: 'Kits',
        price: 54.00,
        image: './img/produto-4.svg',
        shortDesc: 'Conjunto com 2 caixas combinadas em creme solar e blush para compor presentes.',
        fullDesc: 'Duas caixas de tamanhos complementares que conversam entre si nos tons suaves da marca. Ótima opção para quem quer empilhar, organizar ou montar duas entregas harmoniosas.',
        details: 'Contém 2 unidades (P e M) · Papelão cartonado de alta gramatura.'
    },
    {
        id: 'caixa-visor-orvalho',
        name: 'Caixa com Visor Orvalho',
        category: 'Presentes',
        price: 42.00,
        image: './img/produto-5.svg',
        shortDesc: 'Caixa cartonada com visor transparente em arco para revelar o conteúdo com charme.',
        fullDesc: 'O recorte em arco com acetato cristal deixa o presente parcialmente à mostra antes mesmo da abertura, trazendo um toque editorial a lembranças e encomendas.',
        details: 'Medidas aproximadas: 24 × 18 × 9 cm · Visor em acetato · Cinta dourada.'
    },
    {
        id: 'kit-trio-atelier',
        name: 'Kit Trio Atelier',
        category: 'Kits',
        price: 68.00,
        image: './img/produto-6.svg',
        shortDesc: 'Trio escalonado de caixas nos tons creme, pêssego e blush com laço central.',
        fullDesc: 'Nosso kit mais completo: três tamanhos pensados para decoração, organização de objetos ou montagem de presentes em camadas com identidade visual impecável.',
        details: 'Contém 3 caixas (P, M e G) · Acabamento fosco aveludado · Pronto para uso.'
    }
];

const STORAGE_KEY = 'capim_dourado_sacola_v2';

const formatBRL = (value) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

let cart = loadCart();
let currentCategory = 'Todos';
let modalProduct = null;
let modalQty = 1;

function loadCart() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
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
   Header scroll & menu mobile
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
}

/* =========================================================
   Renderização do catálogo & filtros
   ========================================================= */
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const list =
        currentCategory === 'Todos'
            ? PRODUCTS
            : PRODUCTS.filter((p) => p.category === currentCategory);

    grid.innerHTML = list
        .map(
            (product) => `
        <article class="product-card reveal visible">
            <div class="product-media">
                <span class="product-tag">${product.category}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="quick-add" type="button" data-quick-add="${product.id}" aria-label="Adicionar ${product.name} à sacola" title="Adicionar à sacola">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14"/>
                    </svg>
                </button>
            </div>
            <div class="product-body">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.shortDesc}</p>
                <div class="product-footer">
                    <span class="product-price">${formatBRL(product.price)}</span>
                    <button class="product-link" type="button" data-open-product="${product.id}">Ver produto</button>
                </div>
            </div>
        </article>
    `
        )
        .join('');

    grid.querySelectorAll('[data-open-product]').forEach((btn) => {
        btn.addEventListener('click', () => openProductModal(btn.dataset.openProduct));
    });

    grid.querySelectorAll('[data-quick-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
            addToCart(btn.dataset.quickAdd, 1);
            showToast('Adicionado à sacola ✨');
        });
    });
}

function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderProducts();
        });
    });
}

/* =========================================================
   Modal de detalhes do produto
   ========================================================= */
function openProductModal(productId) {
    const backdrop = document.getElementById('productModal');
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!backdrop || !product) return;

    modalProduct = product;
    modalQty = 1;

    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalCategory').textContent = product.category;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = formatBRL(product.price);
    document.getElementById('modalDesc').textContent = product.fullDesc;
    document.getElementById('modalDetails').textContent = product.details;
    document.getElementById('modalQtyValue').textContent = String(modalQty);

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const backdrop = document.getElementById('productModal');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function initModal() {
    const backdrop = document.getElementById('productModal');
    if (!backdrop) return;

    document.getElementById('modalClose')?.addEventListener('click', closeProductModal);
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeProductModal();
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
        addToCart(modalProduct.id, modalQty);
        closeProductModal();
        openCartDrawer();
        showToast(`${modalQty}x ${modalProduct.name} na sacola`);
    });
}

/* =========================================================
   Sacola lateral
   ========================================================= */
function addToCart(productId, qty = 1) {
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: productId, qty });
    }
    saveCart();
    renderCart();
}

function updateCartQty(productId, delta) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter((i) => i.id !== productId);
    }
    saveCart();
    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter((i) => i.id !== productId);
    saveCart();
    renderCart();
}

function renderCart() {
    const badge = document.getElementById('cartBadge');
    const body = document.getElementById('drawerBody');
    const subtotalEl = document.getElementById('cartSubtotal');
    const checkoutBtn = document.getElementById('checkoutBtn');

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
        return;
    }

    let total = 0;
    body.innerHTML = cart
        .map((item) => {
            const product = PRODUCTS.find((p) => p.id === item.id);
            if (!product) return '';
            const itemTotal = product.price * item.qty;
            total += itemTotal;
            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="cart-item-info">
                        <h4>${product.name}</h4>
                        <div class="cart-item-price">${formatBRL(itemTotal)}</div>
                        <div class="cart-item-actions">
                            <div class="qty-control" style="transform: scale(0.9); transform-origin: left;">
                                <button type="button" data-cart-minus="${product.id}" aria-label="Diminuir">−</button>
                                <span>${item.qty}</span>
                                <button type="button" data-cart-plus="${product.id}" aria-label="Aumentar">+</button>
                            </div>
                            <button type="button" class="cart-remove" data-cart-remove="${product.id}">Remover</button>
                        </div>
                    </div>
                </div>
            `;
        })
        .join('');

    subtotalEl.textContent = formatBRL(total);
    if (checkoutBtn) checkoutBtn.disabled = false;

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

function initCartDrawer() {
    document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
    document.getElementById('drawerClose')?.addEventListener('click', closeCartDrawer);
    document.getElementById('drawerBackdrop')?.addEventListener('click', closeCartDrawer);

    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
        if (!cart.length) return;
        const lines = cart
            .map((item) => {
                const p = PRODUCTS.find((x) => x.id === item.id);
                return p ? `${item.qty}x ${p.name} (${formatBRL(p.price * item.qty)})` : '';
            })
            .filter(Boolean)
            .join('\n');
        const total = cart.reduce((sum, item) => {
            const p = PRODUCTS.find((x) => x.id === item.id);
            return sum + (p ? p.price * item.qty : 0);
        }, 0);
        const text = `Olá! Gostaria de encomendar na Capim Dourado:\n${lines}\nTotal: ${formatBRL(total)}`;

        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(text).catch(() => {});
        }
        showToast('Resumo do pedido copiado! Envie pelo @Capim_douorado');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProductModal();
            closeCartDrawer();
        }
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
    renderProducts();
    initModal();
    initCartDrawer();
    renderCart();
    initNewsletter();
    initReveal();
});
