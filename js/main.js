/* ========================================
   دليل فعاليات الجامعة الافتراضية
   main.js - التفاعلات الرئيسية
   ======================================== */

// ========================================
// 1. السلايدر للفعاليات البارزة
// ========================================
$(document).ready(function() {
    // تهيئة السلايدر إذا كان العنصر موجوداً
    if ($('.featured-slider .slick-slider').length === 0 && $('.featured-slider').length > 0) {
        $('.featured-slider').slick({
            rtl: true,
            dots: true,
            infinite: true,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 4000,
            arrows: true,
            prevArrow: '<button type="button" class="slick-prev">←</button>',
            nextArrow: '<button type="button" class="slick-next">→</button>'
        });
    }
});

// ========================================
// 2. فلترة الفعاليات
// ========================================
function filterEvents() {
    const category = document.getElementById('filterCategory')?.value;
    const date = document.getElementById('filterDate')?.value;
    const search = document.getElementById('searchEvents')?.value.toLowerCase();
    
    const eventCards = document.querySelectorAll('.event-card');
    let visibleCount = 0;
    
    eventCards.forEach(card => {
        let show = true;
        
        // فلترة حسب التصنيف
        if (category && category !== 'all') {
            const cardCategory = card.getAttribute('data-category');
            if (cardCategory !== category) show = false;
        }
        
        // فلترة حسب التاريخ
        if (date && show) {
            const eventDate = card.getAttribute('data-date');
            if (eventDate && eventDate < date) show = false;
        }
        
        // فلترة حسب البحث
        if (search && show) {
            const title = card.querySelector('.card-title')?.innerText.toLowerCase() || '';
            const description = card.querySelector('.card-text')?.innerText.toLowerCase() || '';
            if (!title.includes(search) && !description.includes(search)) show = false;
        }
        
        card.style.display = show ? 'block' : 'none';
        if (show) visibleCount++;
    });
    
    // عرض رسالة إذا لم تكن هناك نتائج
    const resultsMsg = document.getElementById('resultsMessage');
    if (resultsMsg) {
        if (visibleCount === 0) {
            resultsMsg.style.display = 'block';
        } else {
            resultsMsg.style.display = 'none';
        }
    }
}

// ========================================
// 3. التحقق من نموذج الاتصال
// ========================================
function validateContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const message = document.getElementById('contactMessage');
    const alertDiv = document.getElementById('formAlert');
    
    // مسح الأخطاء السابقة
    [name, email, message].forEach(field => {
        field.classList.remove('is-invalid');
    });
    
    let isValid = true;
    let errorMessage = '';
    
    // التحقق من الاسم
    if (!name.value.trim()) {
        name.classList.add('is-invalid');
        errorMessage += '• الرجاء إدخال الاسم<br>';
        isValid = false;
    }
    
    // التحقق من البريد الإلكتروني
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        email.classList.add('is-invalid');
        errorMessage += '• الرجاء إدخال البريد الإلكتروني<br>';
        isValid = false;
    } else if (!emailPattern.test(email.value)) {
        email.classList.add('is-invalid');
        errorMessage += '• الرجاء إدخال بريد إلكتروني صحيح<br>';
        isValid = false;
    }
    
    // التحقق من الرسالة
    if (!message.value.trim()) {
        message.classList.add('is-invalid');
        errorMessage += '• الرجاء إدخال الرسالة<br>';
        isValid = false;
    } else if (message.value.trim().length < 10) {
        message.classList.add('is-invalid');
        errorMessage += '• يجب أن تكون الرسالة 10 أحرف على الأقل<br>';
        isValid = false;
    }
    
    // عرض رسالة النتيجة
    if (isValid) {
        alertDiv.innerHTML = `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <strong>تم الإرسال بنجاح!</strong> شكراً لتواصلك معنا. سنرد عليك قريباً.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        document.getElementById('contactForm').reset();
        
        // تمرير إلى الرسالة
        alertDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // إخفاء الرسالة بعد 5 ثوان
        setTimeout(() => {
            const alert = alertDiv.querySelector('.alert');
            if (alert) alert.remove();
        }, 5000);
    } else {
        alertDiv.innerHTML = `
            <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <strong>خطأ في الإرسال!</strong><br>
                ${errorMessage}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
    }
    
    return false;
}

// ========================================
// 4. زر العودة للأعلى (Scroll to Top)
// ========================================
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    if (!scrollBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// 5. حفظ تفضيلات التصنيف في localStorage
// ========================================
function saveCategoryPreference(category) {
    localStorage.setItem('preferredCategory', category);
}

function loadCategoryPreference() {
    const savedCategory = localStorage.getItem('preferredCategory');
    if (savedCategory && document.getElementById('filterCategory')) {
        document.getElementById('filterCategory').value = savedCategory;
        filterEvents();
    }
}

// ========================================
// 6. مودال حجز مكان (Bonus)
// ========================================
function openBookingModal(eventName, eventDate, eventLocation) {
    const modalBody = document.getElementById('bookingModalBody');
    if (modalBody) {
        modalBody.innerHTML = `
            <p><strong>الفعالية:</strong> ${eventName}</p>
            <p><strong>التاريخ:</strong> ${eventDate}</p>
            <p><strong>المكان:</strong> ${eventLocation}</p>
            <hr>
            <form id="bookingForm">
                <div class="mb-3">
                    <label class="form-label">الاسم الكامل</label>
                    <input type="text" class="form-control" id="bookingName" required>
                </div>
                <div class="mb-3">
                    <label class="form-label">البريد الإلكتروني</label>
                    <input type="email" class="form-control" id="bookingEmail" required>
                </div>
                <div class="mb-3">
                    <label class="form-label">عدد التذاكر</label>
                    <input type="number" class="form-control" id="bookingTickets" min="1" max="10" value="1">
                </div>
            </form>
        `;
    }
    
    const modal = new bootstrap.Modal(document.getElementById('bookingModal'));
    modal.show();
}

function confirmBooking() {
    const name = document.getElementById('bookingName')?.value;
    const email = document.getElementById('bookingEmail')?.value;
    const tickets = document.getElementById('bookingTickets')?.value;
    
    if (name && email) {
        alert(`تم حجز ${tickets} تذكرة بنجاح! سيتم إرسال التأكيد إلى ${email}`);
        bootstrap.Modal.getInstance(document.getElementById('bookingModal')).hide();
    } else {
        alert('الرجاء إدخال جميع البيانات المطلوبة');
    }
}

// ========================================
// 7. إضافة فعالية للتقويم (Google Calendar)
// ========================================
function addToCalendar(eventName, eventDate, eventLocation, eventDescription) {
    // تحويل التاريخ إلى صيغة Google Calendar
    const startDate = new Date(eventDate);
    const endDate = new Date(startDate);
    endDate.setHours(startDate.getHours() + 2);
    
    const startStr = startDate.toISOString().replace(/-|:|\./g, '');
    const endStr = endDate.toISOString().replace(/-|:|\./g, '');
    
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventName)}&dates=${startStr}/${endStr}&details=${encodeURIComponent(eventDescription)}&location=${encodeURIComponent(eventLocation)}`;
    
    window.open(url, '_blank');
}

// ========================================
// 8. مشاركة الفعالية
// ========================================
function shareEvent(eventName, eventUrl) {
    if (navigator.share) {
        navigator.share({
            title: eventName,
            text: 'تفضل بمشاهدة هذه الفعالية الرائعة!',
            url: eventUrl
        }).catch(() => console.log('تم إلغاء المشاركة'));
    } else {
        // نسخ الرابط للحالات التي لا تدعم Web Share API
        navigator.clipboard.writeText(eventUrl);
        alert('تم نسخ رابط الفعالية! يمكنك مشاركته الآن.');
    }
}

// ========================================
// 9. تبديل الوضع المظلم (Dark Mode - Bonus)
// ========================================
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    const icon = document.querySelector('#darkModeToggle i');
    if (icon) {
        icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
    }
}

function loadDarkModePreference() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        const icon = document.querySelector('#darkModeToggle i');
        if (icon) icon.className = 'fas fa-sun';
    }
}

// إضافة تنسيقات الوضع المظلم ديناميكياً
const darkModeStyles = `
    body.dark-mode {
        background-color: #1a1a2e;
        color: #eee;
    }
    body.dark-mode .navbar,
    body.dark-mode .event-card,
    body.dark-mode .filter-bar,
    body.dark-mode .contact-form,
    body.dark-mode .contact-info,
    body.dark-mode .team-card,
    body.dark-mode .related-event-card {
        background-color: #16213e;
        color: #eee;
    }
    body.dark-mode .event-card .card-title,
    body.dark-mode .event-card .card-text {
        color: #eee;
    }
    body.dark-mode .footer {
        background-color: #0f0f23;
    }
`;

// إضافة التنسيقات
const styleSheet = document.createElement("style");
styleSheet.textContent = darkModeStyles;
document.head.appendChild(styleSheet);

// ========================================
// 10. تهيئة جميع الوظائف عند تحميل الصفحة
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة زر العودة للأعلى
    initScrollToTop();
    
    // تحميل تفضيل الوضع المظلم
    loadDarkModePreference();
    
    // تحميل تفضيل التصنيف
    loadCategoryPreference();
    
    // إضافة مستمعي الأحداث للفلترة إذا كانت موجودة
    if (document.getElementById('filterCategory')) {
        document.getElementById('filterCategory').addEventListener('change', () => {
            saveCategoryPreference(document.getElementById('filterCategory').value);
            filterEvents();
        });
        document.getElementById('filterDate')?.addEventListener('change', filterEvents);
        document.getElementById('searchEvents')?.addEventListener('input', filterEvents);
        document.getElementById('searchBtn')?.addEventListener('click', filterEvents);
    }
    
    // إضافة مستمع لنموذج الاتصال
    if (document.getElementById('contactForm')) {
        document.getElementById('contactForm').addEventListener('submit', validateContactForm);
    }
    
    // إضافة تأثيرات إضافية للبطاقات
    const cards = document.querySelectorAll('.event-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.3s ease';
        });
    });
});