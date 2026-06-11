/* ==========================================================================
   Script para Interações do Agro Forte & Sustentável
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Efeito de Clique Interativo nos Cards
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.style.cursor = 'pointer';
        
        card.addEventListener('click', () => {
            const titulo = card.querySelector('h2').innerText;
            console.log(`Você demonstrou interesse em: ${titulo}`);
            
            // Pequena animação de pulso ao clicar
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = 'translateY(-5px)';
            }, 150);
        });
    });

    // 2. Animação de Revelação (Fade-In) ao Rolar a Página
    const elementosAnimar = document.querySelectorAll('.card, .destaque');
    
    // Configura o estado inicial dos elementos via JS para não quebrar o CSS puro
    elementosAnimar.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    const verificarVisibilidade = () => {
        const alturaJanela = window.innerHeight;
        
        elementosAnimar.forEach(el => {
            const posicaoElemento = el.getBoundingClientRect().top;
            
            // Se o elemento estiver visível na tela, ativa a animação
            if (posicaoElemento < alturaJanela - 50) {
                el.style.opacity = '1';
                // Mantém o efeito de hover original do CSS após subir
                if (el.classList.contains('card')) {
                    el.style.transform = 'translateY(0)';
                } else {
                    el.style.transform = 'none';
                }
            }
        });
    };

    // Executa uma vez ao carregar e depois sempre que rolar a página
    verificarVisibilidade();
    window.addEventListener('scroll', verificarVisibilidade);
});