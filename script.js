// 侧边栏导航高亮
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.page-section');

// 滚动时更新导航高亮
window.addEventListener('scroll', function() {
    let current = '';
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// 平滑滚动
navItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 20;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 图片放大功能（通用函数）
const imageModal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const closeModal = document.getElementById('close-modal');

function openModal(imageSrc, imageAlt) {
    imageModal.style.display = 'block';
    modalImage.src = imageSrc;
    modalImage.alt = imageAlt || '';
    document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
    imageModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 知识图谱图片
const graphImage = document.getElementById('graph-image');
const zoomBtn = document.getElementById('zoom-btn');

if (graphImage) {
    graphImage.addEventListener('click', function() {
        openModal(graphImage.src, graphImage.alt);
    });
}

if (zoomBtn) {
    zoomBtn.addEventListener('click', function() {
        openModal(graphImage.src, graphImage.alt);
    });
}

// 简历图片
const resumeImage = document.getElementById('resume-image');
const resumeZoomBtn = document.getElementById('resume-zoom-btn');

if (resumeImage) {
    resumeImage.addEventListener('click', function() {
        openModal(resumeImage.src, resumeImage.alt);
    });
}

if (resumeZoomBtn) {
    resumeZoomBtn.addEventListener('click', function() {
        openModal(resumeImage.src, resumeImage.alt);
    });
}

// 关闭模态框
if (closeModal) {
    closeModal.addEventListener('click', closeModalFunc);
}

if (imageModal) {
    imageModal.addEventListener('click', function(e) {
        if (e.target === imageModal) {
            closeModalFunc();
        }
    });
}

// 键盘ESC关闭模态框
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && imageModal.style.display === 'block') {
        closeModalFunc();
    }
});

// 滚动动画观察器
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察需要动画的元素
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.text-block, .info-box, .edu-card, .exp-item, .award-year-group, .legend-item, .resume-image-wrapper, .resume-info, .highlight-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// 移动端菜单切换（如果需要）
const sidebar = document.querySelector('.sidebar');
let lastScrollTop = 0;

// 添加滚动时的侧边栏效果
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (window.innerWidth <= 1024) {
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // 向下滚动
            if (sidebar) sidebar.style.transform = 'translateX(-100%)';
        } else {
            // 向上滚动
            if (scrollTop < 100) {
                if (sidebar) sidebar.style.transform = 'translateX(0)';
            }
        }
    }
    
    lastScrollTop = scrollTop;
});

// 数字计数动画（可选）
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// 当统计数字进入视口时触发动画
const statNumbers = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const text = entry.target.textContent;
            if (!isNaN(text)) {
                animateCounter(entry.target, parseInt(text));
            }
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statObserver.observe(stat);
});

// 页面加载动画
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(function() {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// 为卡片添加视差效果
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-banner');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// 鼠标跟随效果（为交互元素添加）
const interactiveElements = document.querySelectorAll('.info-box, .edu-card, .exp-item, .award-tag');
interactiveElements.forEach(element => {
    element.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});
