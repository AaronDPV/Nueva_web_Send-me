document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.className = navbar.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
            }
        });

        navbar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (link.parentElement && link.parentElement.id === 'darContainer' && window.innerWidth <= 980) {
                    return;
                }
                navbar.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });
    }

    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        });

        scrollTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const container = document.getElementById('darContainer');
    const menu = document.getElementById('darMenu');
    const linkDar = container ? container.querySelector('a') : null;

    if (container && menu && linkDar) {
        linkDar.addEventListener('click', function (e) {
            if (window.innerWidth <= 980) {
                e.preventDefault();
                e.stopPropagation();
                menu.classList.toggle('mostrar-menu');
            }
        });

        container.addEventListener('mouseenter', function () {
            if (window.innerWidth > 980) {
                menu.classList.add('mostrar-menu');
            }
        });
        container.addEventListener('mouseleave', function () {
            if (window.innerWidth > 980) {
                menu.classList.remove('mostrar-menu');
            }
        });
    }

    // Soporte para botones con data-modal-target y botones de cierre
    document.querySelectorAll('[data-modal-target]').forEach(button => {
        button.addEventListener('click', () => {
            const targetSelector = button.dataset.modalTarget;
            const modal = document.querySelector(targetSelector);
            if (modal && modal.id) {
                openModal(modal.id);
            }
        });
    });

    document.querySelectorAll('.close-btn, .close-btn-floating').forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            if (modal && modal.id) {
                closeModal(modal.id);
            }
        });
    });

    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.addEventListener('click', () => {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
            });
            overlay.classList.remove('active');
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
            });
            const ov = document.getElementById('overlay');
            if (ov) ov.classList.remove('active');
        }
    });
});

function openModal(modalId) {
    const modal = typeof modalId === 'string' ? document.getElementById(modalId) : modalId;
    const overlay = document.getElementById('overlay');
    if (modal) {
        modal.classList.add('active');
        if (overlay) overlay.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = typeof modalId === 'string' ? document.getElementById(modalId) : modalId;
    const overlay = document.getElementById('overlay');
    if (modal) {
        modal.classList.remove('active');
    }
    const anyStillActive = document.querySelectorAll('.modal.active').length > 0;
    if (overlay && !anyStillActive) {
        overlay.classList.remove('active');
    }
}

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            const toast = document.getElementById('sendmeToast');
            if (toast) {
                toast.innerHTML = '<i class="fas fa-check-circle"></i> <span>Número de cuenta copiado al portapapeles.</span>';
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 2500);
            }
        }).catch(() => { });
    }
}
