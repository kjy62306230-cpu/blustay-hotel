// ==========================================
// BLUE STAY - Main Script
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    // Navbar scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Hamburger
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        navLinks.querySelectorAll('a').forEach(l => l.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }));
    }

    // Fade in
    const fadeEls = document.querySelectorAll(
        '.room-card, .fac-card, .gs-item, .gm-item, .amenity-item, ' +
        '.other-fac, .about-grid, .pet-grid, .fac-detail-grid, ' +
        '.room-detail-grid, .loc-card, .res-info-card, .team-card'
    );
    fadeEls.forEach(el => el.classList.add('fade-in'));
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    fadeEls.forEach(el => observer.observe(el));

    // Gallery filter
    const gfBtns = document.querySelectorAll('.gf-btn');
    const gmItems = document.querySelectorAll('.gm-item');
    if (gfBtns.length) {
        gfBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                gfBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const f = btn.dataset.filter;
                gmItems.forEach(item => {
                    if (f === 'all' || item.dataset.cat === f) {
                        item.style.display = '';
                        requestAnimationFrame(() => item.classList.add('visible'));
                    } else {
                        item.style.display = 'none';
                        item.classList.remove('visible');
                    }
                });
            });
        });
    }

    // Reservation form
    const form = document.getElementById('reservationForm');
    if (form) {
        const checkin = document.getElementById('checkin');
        const checkout = document.getElementById('checkout');
        if (checkin) {
            const today = new Date().toISOString().split('T')[0];
            checkin.setAttribute('min', today);
            checkin.addEventListener('change', () => {
                if (checkout) {
                    const next = new Date(checkin.value);
                    next.setDate(next.getDate() + 1);
                    checkout.setAttribute('min', next.toISOString().split('T')[0]);
                    if (checkout.value && checkout.value <= checkin.value) {
                        checkout.value = next.toISOString().split('T')[0];
                    }
                }
            });
        }

        form.addEventListener('submit', e => {
            e.preventDefault();
            const name = form.querySelector('#name').value;
            const phone = form.querySelector('#phone').value;
            const ci = form.querySelector('#checkin').value;
            const co = form.querySelector('#checkout').value;
            const room = form.querySelector('#room');
            const guests = form.querySelector('#guests');

            if (name && phone && ci && co) {
                const ciDate = new Date(ci).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
                const coDate = new Date(co).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
                const nights = Math.ceil((new Date(co) - new Date(ci)) / (1000 * 60 * 60 * 24));

                alert(
                    `예약 신청이 완료되었습니다!\n\n` +
                    `성함: ${name}\n` +
                    `연락처: ${phone}\n` +
                    `체크인: ${ciDate}\n` +
                    `체크아웃: ${coDate} (${nights}박)\n` +
                    `객실: ${room.options[room.selectedIndex]?.text || '-'}\n` +
                    `인원: ${guests.options[guests.selectedIndex]?.text || '-'}\n\n` +
                    `24시간 내 확인 연락을 드리겠습니다.\n감사합니다.`
                );
                form.reset();
            }
        });
    }
});
