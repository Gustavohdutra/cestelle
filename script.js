document.addEventListener('DOMContentLoaded', () => {
    const whatsappNumber = '5531998072157';
    const instagramUrl = 'https://www.instagram.com/cestelle.box/';

    const cards = document.querySelectorAll('.product-card');
    const toast = document.getElementById('toast');

    function showToast(message) {
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 2200);
    }

    cards.forEach(card => {
        const productName = card.getAttribute('data-product');
        const whatsappBtn = card.querySelector('.buy-whatsapp');
        const instagramBtn = card.querySelector('.buy-instagram');

        const message = `Olá! Eu quero realizar o pedido da ${productName}.`;
        const encodedMessage = encodeURIComponent(message);

        if (whatsappBtn) {
            whatsappBtn.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            whatsappBtn.target = '_blank';
            whatsappBtn.rel = 'noreferrer';
        }

        if (instagramBtn) {
            instagramBtn.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(message);
                    showToast('Mensagem copiada! Agora é só colar no Instagram.');
                } catch (error) {
                    showToast('Copie esta mensagem: ' + message);
                }

                setTimeout(() => {
                    window.open(instagramUrl, '_blank');
                }, 300);
            });
        }
    });

    const animatedElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 60);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    animatedElements.forEach((element) => {
        observer.observe(element);
    });
});
