// Carrossel de depoimentos
document.addEventListener('DOMContentLoaded', function () {
    const depoimentos = document.querySelectorAll('.carrossel-depoimento .depoimento');
    const btnLeft = document.querySelector('.carrossel-btn.left');
    const btnRight = document.querySelector('.carrossel-btn.right');
    let atual = 0;

    function mostrarDepoimento(idx) {
        depoimentos.forEach((dep, i) => {
            dep.classList.toggle('ativo', i === idx);
        });
    }

    if (btnLeft && btnRight && depoimentos.length) {
        btnLeft.addEventListener('click', function () {
            atual = (atual - 1 + depoimentos.length) % depoimentos.length;
            mostrarDepoimento(atual);
        });

        btnRight.addEventListener('click', function () {
            atual = (atual + 1) % depoimentos.length;
            mostrarDepoimento(atual);
        });

        mostrarDepoimento(atual);
    }
});

// Carrossel de imagens
document.addEventListener('DOMContentLoaded', function () {
    const imagens = document.querySelectorAll('.carrossel-img-item');
    const btnImgLeft = document.querySelector('#carrossel-imagens .carrossel-img-btn.left');
    const btnImgRight = document.querySelector('#carrossel-imagens .carrossel-img-btn.right');
    let atualImg = 0;

    function mostrarImagem(idx) {
        imagens.forEach((img, i) => {
            img.classList.toggle('ativo', i === idx);
        });
    }

    if (btnImgLeft && btnImgRight && imagens.length) {
        btnImgLeft.addEventListener('click', function () {
            atualImg = (atualImg - 1 + imagens.length) % imagens.length;
            mostrarImagem(atualImg);
        });

        btnImgRight.addEventListener('click', function () {
            atualImg = (atualImg + 1) % imagens.length;
            mostrarImagem(atualImg);
        });

        mostrarImagem(atualImg);
    }
});

// FAQ box única (funciona em index.html e faq.html)
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.faq-pergunta').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const resposta = btn.nextElementSibling;
            const seta = btn.querySelector('.faq-seta');
            const ativa = btn.classList.contains('ativa');
            // Fecha todas
            document.querySelectorAll('.faq-pergunta').forEach(b => b.classList.remove('ativa'));
            document.querySelectorAll('.faq-resposta').forEach(r => r.style.display = 'none');
            document.querySelectorAll('.faq-seta').forEach(s => s.style.transform = 'rotate(0deg)');
            // Abre se não estava ativa
            if (!ativa) {
                btn.classList.add('ativa');
                resposta.style.display = 'block';
                seta.style.transform = 'rotate(90deg)';
            }
        });
    });
});

// Carrossel de instrutores
document.addEventListener('DOMContentLoaded', function () {
    const instrutores = document.querySelectorAll('.carrossel-instrutores-wrapper .instrutor');
    const btnInstrutorLeft = document.querySelector('.carrossel-instrutor-btn.left');
    const btnInstrutorRight = document.querySelector('.carrossel-instrutor-btn.right');
    let atualInstrutor = 0;

    function mostrarInstrutor(idx) {
        instrutores.forEach((inst, i) => {
            inst.classList.toggle('ativo', i === idx);
        });
    }

    if (btnInstrutorLeft && btnInstrutorRight && instrutores.length) {
        btnInstrutorLeft.addEventListener('click', function () {
            atualInstrutor = (atualInstrutor - 1 + instrutores.length) % instrutores.length;
            mostrarInstrutor(atualInstrutor);
        });

        btnInstrutorRight.addEventListener('click', function () {
            atualInstrutor = (atualInstrutor + 1) % instrutores.length;
            mostrarInstrutor(atualInstrutor);
        });

        mostrarInstrutor(atualInstrutor);
    }
});

// Popups para cursos e especialidades (apenas pelo botão)
document.addEventListener('DOMContentLoaded', function() {
  // Cursos
  document.querySelectorAll('.curso-card .btn-saiba-mais').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const popupId = 'popup-' + btn.getAttribute('data-popup');
      const popup = document.getElementById(popupId);
      if (popup) popup.classList.add('active');
    });
  });
  // Especialidades
  document.querySelectorAll('.especialidade-card .btn-saiba-mais').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const popupId = 'popup-' + btn.getAttribute('data-popup');
      const popup = document.getElementById(popupId);
      if (popup) popup.classList.add('active');
    });
  });
  // Fecha popups
  document.querySelectorAll('.close-popup').forEach(function(btn) {
    btn.addEventListener('click', function() {
      btn.closest('.curso-popup, .especialidade-popup').classList.remove('active');
    });
  });
  // Fecha popup ao clicar fora
  document.querySelectorAll('.curso-popup, .especialidade-popup').forEach(function(popup) {
    popup.addEventListener('click', function(e) {
      if (e.target === popup) popup.classList.remove('active');
    });
  });
});

// Carrossel de cards
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.carrossel-cards').forEach(function(carrossel) {
    const wrapper = carrossel.querySelector('.carrossel-cards-wrapper');
    const cards = wrapper.querySelectorAll('.carrossel-card');
    const btnLeft = carrossel.querySelector('.carrossel-card-btn.left');
    const btnRight = carrossel.querySelector('.carrossel-card-btn.right');
    let atual = 0;

    function scrollToCard(idx) {
      const card = cards[idx];
      if (card) {
        wrapper.scrollTo({
          left: card.offsetLeft - wrapper.offsetLeft,
          behavior: 'smooth'
        });
      }
    }
    btnLeft.onclick = function() {
      atual = Math.max(0, atual - 1);
      scrollToCard(atual);
    };
    btnRight.onclick = function() {
      atual = Math.min(cards.length - 1, atual + 1);
      scrollToCard(atual);
    };

    // Swipe touch
    let startX = 0;
    wrapper.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    });
    wrapper.addEventListener('touchend', (e) => {
      let endX = e.changedTouches[0].clientX;
      if (endX - startX > 40) {
        atual = Math.max(0, atual - 1);
        scrollToCard(atual);
      } else if (startX - endX > 40) {
        atual = Math.min(cards.length - 1, atual + 1);
        scrollToCard(atual);
      }
    });
  });

  // Popups para cards
  document.querySelectorAll('.btn-saiba-mais').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      const popupId = btn.getAttribute('data-popup');
      const popup = document.getElementById(popupId);
      if (popup) popup.classList.add('active');
    });
  });
  document.querySelectorAll('.close-popup').forEach(function(btn) {
    btn.addEventListener('click', function() {
      btn.closest('.popup').classList.remove('active');
    });
  });
  document.querySelectorAll('.popup').forEach(function(popup) {
    popup.addEventListener('click', function(e) {
      if (e.target === popup) popup.classList.remove('active');
    });
  });
});