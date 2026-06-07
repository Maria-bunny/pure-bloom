/**
 * Pure&Bloom — Production page
 * Step gallery interaction
 */

(function () {
  'use strict';

  /* Step gallery — click to show detail */
  const stepCards = document.querySelectorAll('.step-card');
  const detailPanel = document.querySelector('.step-detail');

  if (stepCards.length > 0 && detailPanel) {
    const detailImage = detailPanel.querySelector('.step-detail__image');
    const detailTitle = detailPanel.querySelector('.step-detail__title');
    const detailText = detailPanel.querySelector('.step-detail__text');

    /* Production steps data */
    const stepsData = [
      {
        title: 'Сбор трав',
        text: 'Наши травники вручную собирают липовый цвет, ромашку и другие растения в экологически чистых районах Башкортостана. Сбор происходит в оптимальное время — когда растения максимально насыщены полезными веществами.'
      },
      {
        title: 'Сушка и подготовка',
        text: 'Собранное сырьё проходит щадящую сушку при контролируемой температуре, сохраняя все активные компоненты. Каждая партия проверяется на чистоту и отсутствие посторонних примесей.'
      },
      {
        title: 'Экстракция',
        text: 'Из растений извлекаются ценные масла и экстракты с помощью современных экологичных технологий — без агрессивных растворителей. Процесс контролируется технологом на каждом этапе.'
      },
      {
        title: 'Смешивание формул',
        text: 'По рецептурам, разработанным Марией, компоненты соединяются в точных пропорциях. Гиалуроновая кислота, масла шиповника и растительные экстракты создают гармоничные формулы.'
      },
      {
        title: 'Контроль качества',
        text: 'Каждая партия проходит многоступенчатый контроль: проверка pH, текстуры, стабильности и микробиологической чистоты. Только идеальные образцы отправляются на упаковку.'
      },
      {
        title: 'Упаковка',
        text: 'Готовая продукция расфасовывается в экологичную упаковку с ботаническим орнаментом. Каждый тюбик и баночка проверяются вручную перед отправкой к вам.'
      }
    ];

    stepCards.forEach(function (card, index) {
      card.addEventListener('click', function () {
        stepCards.forEach(function (c) {
          c.classList.remove('step-card--active');
        });
        card.classList.add('step-card--active');

        const data = stepsData[index];
        if (data) {
          detailTitle.textContent = data.title;
          detailText.textContent = data.text;

          const cardImage = card.querySelector('.step-card__image');
          if (cardImage && detailImage) {
            detailImage.src = cardImage.src;
            detailImage.alt = data.title;
          }
        }

        detailPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    /* Activate first step by default */
    if (stepCards[0]) {
      stepCards[0].classList.add('step-card--active');
    }
  }
})();
