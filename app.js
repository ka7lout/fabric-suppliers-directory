/**
 * دليل موردين الأقمشة والأنواع - JavaScript Application
 * (مع عرض صور عينات الأقمشة المعالجة خلفية البلور وقفل النافذة عبر X حصراً)
 */

// Suppliers Data Store - Strictly Verified Data & Sample Images
const suppliersData = [
    {
        id: "c-1",
        name: "عسل تكس",
        tag: "جباردين بوليستر",
        address: "جسر السويس - ش أبو بكر الصديق (ثاني يمين من شارع 18 - عمارة 208)",
        mapsQuery: "جسر السويس شارع ابو بكر الصديق عماره 208",
        category: ["جبردين", "بوليستر", "فاشل وتر بروف"],
        minPrice: 75,
        maxPrice: 75,
        products: [
            {
                title: "جباردين بوليستر",
                desc: "",
                images: ["images/عسل تكس جباردين بوليستر.JPG", "images/عسل تكس.jpg"],
                badges: [
                    { type: "price", text: "السعر: 75 ج.م / متر" },
                    { type: "spec", text: "العرض: 150 سم", icon: "fa-ruler-horizontal" },
                    { type: "fail", text: "❌ فشل في اختبار الوتر بروف", icon: "fa-circle-xmark" },
                    { type: "waterproof", text: "⭐ يُنصح بالاتصال بأستاذ زكي", icon: "fa-star" }
                ]
            }
        ],
        contacts: [
            { label: "أ/ محمد", phone: "01006578856", type: "call" },
            { label: "أ/ زكي (يُنصح بالاتصال به ⭐)", phone: "01008245882", type: "call" }
        ]
    },
    {
        id: "c-2",
        name: "شركة أيلا تكس (AYLA TEX)",
        tag: "جباردين وتر بروف",
        address: "جسر السويس - شارع أبو بكر الصديق متفرع من شارع الـ 18 (أ/ يوسف)",
        mapsQuery: "جسر السويس شارع ابو بكر الصديق شارع 18",
        category: ["جبردين", "ووتربروف", "ناجح وتر بروف"],
        minPrice: 130,
        maxPrice: 130,
        products: [
            {
                title: "جباردين وتر بروف",
                desc: "",
                images: ["images/ايلا تكس.jpg"],
                badges: [
                    { type: "price", text: "السعر: 130 ج.م / متر" },
                    { type: "spec", text: "العرض: 150 سم", icon: "fa-ruler-horizontal" },
                    { type: "waterproof", text: "💧 نجح في اختبار الوتر بروف", icon: "fa-droplet" }
                ]
            }
        ],
        contacts: [
            { label: "الاتصال المباشر", phone: "01004734899", type: "call" },
            { label: "واتساب", phone: "01146903664", type: "whatsapp", waNum: "201146903664" }
        ]
    },
    {
        id: "c-3",
        name: "شركة سيتا للتجارة والصناعة (C.i.T.A) / Nourtex",
        tag: "بالطو أبيض & ملابس طبية",
        address: "جسر السويس - شارع مصطفى بجوار مسجد مصطفى",
        mapsQuery: "جسر السويس شارع مصطفى بجوار مسجد مصطفى",
        category: ["جبردين", "ملابس طبية", "بوليستر", "ووتربروف", "ناجح وتر بروف", "فاشل وتر بروف"],
        minPrice: 65,
        maxPrice: 130,
        products: [
            {
                title: "خامة بالطو أبيض بوليستر",
                desc: "",
                images: ["images/بوليستر سيتا .jpg", "images/سيتا بوليستر 2 .JPG"],
                badges: [
                    { type: "price", text: "السعر: 65 ج.م" },
                    { type: "waterproof", text: "💧 نجح في اختبار الوتر بروف", icon: "fa-droplet" }
                ]
            },
            {
                title: "جباردين ليكرا ملابس طبية",
                desc: "متاح التصبيغ - سعر الجملة للكميات فوق 500 متر",
                images: ["images/جباردين ليكرا سيتا.JPG", "images/جبردين ليكرا سيتا .jpg", "images/سيتا.jpg"],
                badges: [
                    { type: "price", text: "قطاعي: 130 ج.م" },
                    { type: "price", text: "جملة: 115 ج.م (> 500م)" },
                    { type: "spec", text: "العرض: 160 سم", icon: "fa-ruler-horizontal" },
                    { type: "fail", text: "❌ فشل في اختبار الوتر بروف", icon: "fa-circle-xmark" }
                ]
            }
        ],
        contacts: [
            { label: "الاتصال المباشر", phone: "01044448018", type: "call" },
            { label: "واتساب المبيعات", phone: "01227321844", type: "whatsapp", waNum: "201227321844" }
        ]
    },
    {
        id: "c-4",
        name: "شركة العالمية تكس (Al Alamia Tex)",
        tag: "أقمشة قطن 100%",
        address: "جسر السويس - شارع 18 / الإسماعيلية - القنطرة غرب (شارع الجيش)",
        mapsQuery: "جسر السويس شارع 18 العالمية تكس",
        category: ["جبردين", "قطن", "فاشل وتر بروف"],
        minPrice: 155,
        maxPrice: 160,
        products: [
            {
                title: "جباردين 18-25 (قطن 100%)",
                desc: "",
                images: ["images/جباردين 28-15 العالمية.jpg", "images/العالمية.jpg"],
                badges: [
                    { type: "price", text: "السعر: 160 ج.م" },
                    { type: "spec", text: "العرض: 150 سم", icon: "fa-ruler-horizontal" },
                    { type: "fail", text: "❌ فشل في اختبار الوتر بروف", icon: "fa-circle-xmark" }
                ]
            },
            {
                title: "قطعة قطن 100%",
                desc: "",
                images: ["images/جباردين قطن العالمية .jpg", "images/العالمية2.jpg"],
                badges: [
                    { type: "price", text: "السعر: 155 ج.م" },
                    { type: "spec", text: "العرض: 150 سم", icon: "fa-ruler-horizontal" },
                    { type: "fail", text: "❌ فشل في اختبار الوتر بروف", icon: "fa-circle-xmark" }
                ]
            }
        ],
        contacts: [
            { label: "الاتصال المباشر", phone: "01006794373", type: "call" },
            { label: "إنستا باي / واتساب", phone: "01006794373", type: "whatsapp", waNum: "201006794373" }
        ]
    },
    {
        id: "c-5",
        name: "شركة عبده لانش",
        tag: "أقمشة قطن 100%",
        address: "توريدات أقمشة - جسر السويس والمناطق المجاورة",
        mapsQuery: "جسر السويس عبد لانش توريدات أقمشة",
        category: ["قطن", "فاشل وتر بروف"],
        minPrice: 160,
        maxPrice: 160,
        products: [
            {
                title: "قماش قطن 100%",
                desc: "",
                images: ["images/قطن عبده لانش.jpg"],
                badges: [
                    { type: "price", text: "السعر: 160 ج.م" },
                    { type: "spec", text: "العرض: 150 سم", icon: "fa-ruler-horizontal" },
                    { type: "fail", text: "❌ فشل في اختبار الوتر بروف", icon: "fa-circle-xmark" }
                ]
            }
        ],
        contacts: [
            { label: "أ/ عبده لانش", phone: "01093161599", type: "call" },
            { label: "واتساب", phone: "01093161599", type: "whatsapp", waNum: "201093161599" }
        ]
    },
    {
        id: "c-6",
        name: "مصانع العالمية (المصرية السويسرية العجايب)",
        tag: "جباردين ناعم & سبان",
        address: "فرع شبرا الخيمة (ش 15 مايو) / فرع جسر السويس (ش محمد إبراهيم)",
        mapsQuery: "مصانع العالمية شبرا الخيمة",
        category: ["جبردين", "سبان", "فاشل وتر بروف"],
        minPrice: 61,
        maxPrice: 97,
        products: [
            {
                title: "جباردين ناعم",
                desc: "",
                images: ["images/مصانع المصرية السويسرية.jpg"],
                badges: [
                    { type: "price", text: "السعر: 61 ج.م / متر" },
                    { type: "spec", text: "العرض: 160 سم", icon: "fa-ruler-horizontal" },
                    { type: "fail", text: "❌ فشل في اختبار الوتر بروف", icon: "fa-circle-xmark" }
                ]
            },
            {
                title: "جباردين سبان",
                desc: "",
                images: ["images/مصانع المصرية السويسرية.jpg"],
                badges: [
                    { type: "price", text: "السعر: 97 ج.م / متر" },
                    { type: "spec", text: "العرض: 160 سم", icon: "fa-ruler-horizontal" },
                    { type: "fail", text: "❌ فشل في اختبار الوتر بروف", icon: "fa-circle-xmark" }
                ]
            }
        ],
        contacts: [
            { label: "فرع شبرا الخيمة", phone: "01207703244", type: "call" },
            { label: "فرع جسر السويس", phone: "01274271366", type: "call" }
        ]
    }
];

// App State
let state = {
    searchQuery: "",
    selectedCategory: "all",
    sortBy: "default",
    favorites: JSON.parse(localStorage.getItem("fabric_favs") || "[]"),
    theme: localStorage.getItem("fabric_theme") || "light",
    onlyFavs: false
};

// DOM Elements
const suppliersGrid = document.getElementById("suppliersGrid");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryPills = document.getElementById("categoryPills");
const sortSelect = document.getElementById("sortSelect");
const displayedCount = document.getElementById("displayedCount");
const totalCount = document.getElementById("totalCount");
const countAll = document.getElementById("countAll");
const emptyState = document.getElementById("emptyState");
const resetSearchBtn = document.getElementById("resetSearchBtn");
const favCountBadge = document.getElementById("favCount");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const favFilterBtn = document.getElementById("favFilterBtn");
const toastContainer = document.getElementById("toastContainer");
const supplierModal = document.getElementById("supplierModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const navHome = document.getElementById("navHome");
const navFavs = document.getElementById("navFavs");
const navShare = document.getElementById("navShare");

// Image Viewer Elements
const imageViewerModal = document.getElementById("imageViewerModal");
const closeImgModalBtn = document.getElementById("closeImgModalBtn");
const modalImgDisplay = document.getElementById("modalImgDisplay");
const imgModalTitle = document.getElementById("imgModalTitle");
const imgModalCounter = document.getElementById("imgModalCounter");
const prevImgBtn = document.getElementById("prevImgBtn");
const nextImgBtn = document.getElementById("nextImgBtn");
const imgThumbnails = document.getElementById("imgThumbnails");

// Call Confirmation Elements
const callConfirmModal = document.getElementById("callConfirmModal");
const confirmContactName = document.getElementById("confirmContactName");
const confirmPhoneNum = document.getElementById("confirmPhoneNum");
const cancelCallBtn = document.getElementById("cancelCallBtn");
const proceedCallBtn = document.getElementById("proceedCallBtn");

let pendingCallPhone = null;
let currentImageSet = [];
let currentImgIndex = 0;

// Initialization
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    updateFavBadge();
    renderSuppliers();
    setupEventListeners();
});

// Initialize Theme
function initTheme() {
    if (state.theme === "dark" || (!localStorage.getItem("fabric_theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        document.documentElement.setAttribute("data-theme", "dark");
        themeToggleBtn.innerHTML = `<i class="fa-solid fa-sun text-accent"></i>`;
        state.theme = "dark";
    } else {
        document.documentElement.removeAttribute("data-theme");
        themeToggleBtn.innerHTML = `<i class="fa-solid fa-moon"></i>`;
        state.theme = "light";
    }
}

// Toggle Dark/Light Mode
function toggleTheme() {
    if (state.theme === "light") {
        state.theme = "dark";
        document.documentElement.setAttribute("data-theme", "dark");
        themeToggleBtn.innerHTML = `<i class="fa-solid fa-sun text-accent"></i>`;
    } else {
        state.theme = "light";
        document.documentElement.removeAttribute("data-theme");
        themeToggleBtn.innerHTML = `<i class="fa-solid fa-moon"></i>`;
    }
    localStorage.setItem("fabric_theme", state.theme);
}

// Render Suppliers Grid
function renderSuppliers() {
    let filtered = suppliersData.filter(item => {
        // Category Filter
        if (state.selectedCategory !== "all") {
            if (state.selectedCategory === "ناجح") {
                const isWater = item.products.some(p => p.badges.some(b => b.type === "waterproof"));
                if (!isWater) return false;
            } else if (state.selectedCategory === "فاشل") {
                const isFail = item.products.some(p => p.badges.some(b => b.type === "fail"));
                if (!isFail) return false;
            } else {
                const matchesCat = item.category.some(c => c.includes(state.selectedCategory));
                if (!matchesCat) return false;
            }
        }

        // Favorites Filter
        if (state.onlyFavs && !state.favorites.includes(item.id)) {
            return false;
        }

        // Text Search Query
        if (state.searchQuery.trim() !== "") {
            const q = state.searchQuery.trim().toLowerCase();
            const inName = item.name.toLowerCase().includes(q);
            const inAddress = item.address.toLowerCase().includes(q);
            const inTag = item.tag.toLowerCase().includes(q);
            const inProducts = item.products.some(p => p.title.toLowerCase().includes(q) || (p.desc && p.desc.toLowerCase().includes(q)));
            const inPhone = item.contacts.some(c => c.phone.includes(q));

            return inName || inAddress || inTag || inProducts || inPhone;
        }

        return true;
    });

    // Sorting
    if (state.sortBy === "name-asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    } else if (state.sortBy === "price-asc") {
        filtered.sort((a, b) => (a.minPrice || 9999) - (b.minPrice || 9999));
    } else if (state.sortBy === "price-desc") {
        filtered.sort((a, b) => (b.maxPrice || 0) - (a.maxPrice || 0));
    }

    // Update Counts
    displayedCount.textContent = filtered.length;
    totalCount.textContent = suppliersData.length;
    countAll.textContent = suppliersData.length;

    // Handle Empty State
    if (filtered.length === 0) {
        suppliersGrid.classList.add("hidden");
        emptyState.classList.remove("hidden");
    } else {
        suppliersGrid.classList.remove("hidden");
        emptyState.classList.add("hidden");
        
        suppliersGrid.innerHTML = filtered.map(supplier => createSupplierCardHTML(supplier)).join("");
    }
}

// Create Card HTML
function createSupplierCardHTML(supplier) {
    const isFav = state.favorites.includes(supplier.id);

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(supplier.mapsQuery)}`;

    const productsHTML = supplier.products.map(p => {
        const hasImages = p.images && p.images.length > 0;
        const imagesAttr = hasImages ? JSON.stringify(p.images).replace(/"/g, '&quot;') : '';
        const escapedTitle = p.title.replace(/'/g, "\\'");

        return `
            <div class="product-card-item">
                <div class="product-header">
                    <span class="product-name"><i class="fa-solid fa-sheet-plastic text-accent"></i> ${p.title}</span>
                </div>
                ${p.desc ? `<p class="product-desc">${p.desc}</p>` : ''}
                <div class="specs-grid">
                    ${p.badges.map(b => {
                        let extraClass = '';
                        if (b.type === 'price') extraClass = 'badge-price';
                        else if (b.type === 'waterproof') extraClass = 'badge-waterproof';
                        else if (b.type === 'fail') extraClass = 'badge-fail';
                        return `
                            <span class="badge ${extraClass}">
                                ${b.icon ? `<i class="fa-solid ${b.icon}"></i>` : ''} ${b.text}
                            </span>
                        `;
                    }).join("")}
                </div>
                ${hasImages ? `
                    <button type="button" class="btn-view-sample" onclick="openImageViewer(${imagesAttr}, '${escapedTitle}')">
                        <i class="fa-solid fa-image"></i> 🖼️ عرض عينة القماش
                    </button>
                ` : ''}
            </div>
        `;
    }).join("");

    const contactsHTML = supplier.contacts && supplier.contacts.length > 0 ? supplier.contacts.map(c => {
        if (c.type === "whatsapp") {
            const waUrl = `https://wa.me/${c.waNum || ('2' + c.phone)}?text=${encodeURIComponent('مرحباً، أستفسر عن أسعار خامات أقمشة الملابس الطبية المتاحة لديكم')}`;
            return `
                <div class="contact-action-row">
                    <a href="${waUrl}" target="_blank" class="btn-contact btn-whatsapp" title="محادثة واتساب">
                        <i class="fa-brands fa-whatsapp fa-lg"></i>
                        <span>💬 ${c.label}: ${c.phone}</span>
                    </a>
                    <button class="btn-copy" onclick="copyToClipboard('${c.phone}')" title="نسخ الرقم">
                        <i class="fa-regular fa-copy"></i>
                    </button>
                </div>
            `;
        } else {
            const escapedName = supplier.name.replace(/'/g, "\\'");
            return `
                <div class="contact-action-row">
                    <button type="button" class="btn-contact btn-phone" onclick="requestCallConfirmation('${c.phone}', '${c.label}', '${escapedName}')">
                        <i class="fa-solid fa-phone-volume"></i>
                        <span>📞 ${c.label}: ${c.phone}</span>
                    </button>
                    <button class="btn-copy" onclick="copyToClipboard('${c.phone}')" title="نسخ الرقم">
                        <i class="fa-regular fa-copy"></i>
                    </button>
                </div>
            `;
        }
    }).join("") : `<div class="no-contacts-msg">📍 التواصل متاح في مقر التوريد أو الكارت المرفق</div>`;

    return `
        <div class="supplier-card" data-id="${supplier.id}">
            <div>
                <div class="card-header-row">
                    <div class="company-title-area">
                        <h2 class="company-name">${supplier.name}</h2>
                        <span class="company-tag">${supplier.tag}</span>
                    </div>
                    <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFav('${supplier.id}', event)" title="إضافة للمفضلة">
                        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
                    </button>
                </div>

                <div class="address-block">
                    <div class="address-text">
                        <i class="fa-solid fa-location-dot"></i>
                        <span>${supplier.address}</span>
                    </div>
                    <a href="${mapsUrl}" target="_blank" class="btn-map-icon" title="فتح في الخرائط">
                        <i class="fa-solid fa-map-location-dot"></i> الخريطة
                    </a>
                </div>

                <div class="products-wrapper">
                    ${productsHTML}
                </div>
            </div>

            <div class="contacts-section">
                <div class="contacts-header">بيانات التواصل المباشر</div>
                ${contactsHTML}
            </div>
        </div>
    `;
}

// Image Viewer Functions
function openImageViewer(images, title) {
    if (!images || images.length === 0) return;
    currentImageSet = images;
    currentImgIndex = 0;
    imgModalTitle.textContent = title;
    updateImgDisplay();
    imageViewerModal.classList.remove("hidden");
}

function updateImgDisplay() {
    modalImgDisplay.src = encodeURI(currentImageSet[currentImgIndex]);
    imgModalCounter.textContent = `${currentImgIndex + 1} / ${currentImageSet.length}`;

    if (currentImageSet.length > 1) {
        prevImgBtn.classList.remove("hidden");
        nextImgBtn.classList.remove("hidden");
        imgThumbnails.innerHTML = currentImageSet.map((img, idx) => `
            <img src="${encodeURI(img)}" class="thumb-img ${idx === currentImgIndex ? 'active' : ''}" onclick="selectImgIndex(${idx})">
        `).join("");
    } else {
        prevImgBtn.classList.add("hidden");
        nextImgBtn.classList.add("hidden");
        imgThumbnails.innerHTML = "";
    }
}

function selectImgIndex(idx) {
    currentImgIndex = idx;
    updateImgDisplay();
}

function closeImageViewer() {
    imageViewerModal.classList.add("hidden");
    currentImageSet = [];
    currentImgIndex = 0;
}

// Copy to Clipboard Utility
function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`تم نسخ الرقم (${text}) إلى الحافظة!`, "success");
        }).catch(() => fallbackCopy(text));
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        showToast(`تم نسخ الرقم (${text}) بنجاح!`, "success");
    } catch (err) {
        showToast(`عذراً، تعذر النسخ المباشر`, "error");
    }
    document.body.removeChild(textArea);
}

// Show Toast Message
function showToast(msg, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i>
        <span>${msg}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(10px)";
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

// Toggle Favorite State
function toggleFav(id, event) {
    if (event) event.stopPropagation();

    const index = state.favorites.indexOf(id);
    if (index > -1) {
        state.favorites.splice(index, 1);
        showToast("تمت الإزالة من المفضلة");
    } else {
        state.favorites.push(id);
        showToast("تمت الإضافة إلى المفضلة ❤️");
    }

    localStorage.setItem("fabric_favs", JSON.stringify(state.favorites));
    updateFavBadge();
    renderSuppliers();
}

function updateFavBadge() {
    favCountBadge.textContent = state.favorites.length;
}

// Setup Event Listeners
function setupEventListeners() {
    // Search input
    searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        if (state.searchQuery.trim() !== "") {
            clearSearchBtn.classList.remove("hidden");
        } else {
            clearSearchBtn.classList.add("hidden");
        }
        renderSuppliers();
    });

    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.searchQuery = "";
        clearSearchBtn.classList.add("hidden");
        renderSuppliers();
    });

    resetSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.searchQuery = "";
        state.selectedCategory = "all";
        state.onlyFavs = false;
        clearSearchBtn.classList.add("hidden");

        document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
        document.querySelector('.pill[data-category="all"]').classList.add("active");

        renderSuppliers();
    });

    // Category Pills Filter
    categoryPills.addEventListener("click", (e) => {
        const pill = e.target.closest(".pill");
        if (!pill) return;

        document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");

        state.selectedCategory = pill.dataset.category;
        state.onlyFavs = false;
        renderSuppliers();
    });

    // Sort Dropdown
    sortSelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        renderSuppliers();
    });

    // Theme Toggle
    themeToggleBtn.addEventListener("click", toggleTheme);

    // Favorite Filter Header Button
    favFilterBtn.addEventListener("click", () => {
        state.onlyFavs = !state.onlyFavs;
        if (state.onlyFavs) {
            favFilterBtn.style.background = "#ef4444";
            showToast("عرض الشركات المفضلة فقط");
        } else {
            favFilterBtn.style.background = "";
        }
        renderSuppliers();
    });

    // Mobile Bottom Nav Controls
    navHome.addEventListener("click", () => {
        state.onlyFavs = false;
        state.selectedCategory = "all";
        navHome.classList.add("active");
        navFavs.classList.remove("active");
        renderSuppliers();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    navFavs.addEventListener("click", () => {
        state.onlyFavs = true;
        navFavs.classList.add("active");
        navHome.classList.remove("active");
        renderSuppliers();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Share Button (if present)
    if (navShare) {
        navShare.addEventListener("click", () => {
            if (navigator.share) {
                navigator.share({
                    title: "دليل موردين أقمشة الملابس الطبية - جسر السويس",
                    text: "دليل أسعار وبيانات تواصل موردي أقمشة السكرابات والبالطوهات الطبية في جسر السويس",
                    url: window.location.href
                }).catch(() => {});
            } else {
                copyToClipboard(window.location.href);
            }
        });
    }

    // Modal Close (Supplier detail modal)
    closeModalBtn.addEventListener("click", () => {
        supplierModal.classList.add("hidden");
    });
    supplierModal.addEventListener("click", (e) => {
        if (e.target === supplierModal) {
            supplierModal.classList.add("hidden");
        }
    });

    // Image Viewer Modal CLOSE ONLY ON X BUTTON CLICK!
    closeImgModalBtn.addEventListener("click", closeImageViewer);

    prevImgBtn.addEventListener("click", () => {
        currentImgIndex = (currentImgIndex - 1 + currentImageSet.length) % currentImageSet.length;
        updateImgDisplay();
    });

    nextImgBtn.addEventListener("click", () => {
        currentImgIndex = (currentImgIndex + 1) % currentImageSet.length;
        updateImgDisplay();
    });

    // PREVENT CLOSING IMAGE MODAL WHEN CLICKING OUTSIDE OR ON OVERLAY!
    imageViewerModal.addEventListener("click", (e) => {
        // e.stopPropagation() ensures clicking backdrop does NOT close the modal!
    });

    // Call Confirmation Handlers
    cancelCallBtn.addEventListener("click", closeCallConfirmModal);
    proceedCallBtn.addEventListener("click", () => {
        if (pendingCallPhone) {
            window.location.href = `tel:${pendingCallPhone}`;
        }
        closeCallConfirmModal();
    });
    callConfirmModal.addEventListener("click", (e) => {
        if (e.target === callConfirmModal) {
            closeCallConfirmModal();
        }
    });

    // Disable pinch-zoom and gesture scale on mobile devices
    document.addEventListener("gesturestart", (e) => {
        e.preventDefault();
    });
    document.addEventListener("gesturechange", (e) => {
        e.preventDefault();
    });
    document.addEventListener("gestureend", (e) => {
        e.preventDefault();
    });
}

// Call Confirmation Logic
function requestCallConfirmation(phone, label, companyName) {
    pendingCallPhone = phone;
    confirmContactName.textContent = `${companyName} - ${label}`;
    confirmPhoneNum.textContent = phone;
    callConfirmModal.classList.remove("hidden");
}

function closeCallConfirmModal() {
    callConfirmModal.classList.add("hidden");
    pendingCallPhone = null;
}
