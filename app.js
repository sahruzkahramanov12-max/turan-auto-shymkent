'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. SCROLL PROGRESS, HEADER & HERO PARALLAX
  ========================================================= */
  const scrollProgress = document.getElementById('scrollProgress');
  const siteHeader = document.getElementById('siteHeader');
  const heroMedia = document.getElementById('heroMedia');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', scrollTop > 28);
    if (heroMedia && scrollTop < window.innerHeight) {
      heroMedia.style.transform = `translate3d(0, ${scrollTop * 0.16}px, 0)`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* =========================================================
     2. MOBILE MENU DRAWER
  ========================================================= */
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !isOpen;
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* =========================================================
     3. REVEAL OBSERVER & ANIMATED COUNTERS
  ========================================================= */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const animateCounter = (el) => {
    const target = Number(el.dataset.counter || 0);
    const duration = 1100;
    const start = performance.now();

    const frame = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  };

  document.querySelectorAll('[data-counter]').forEach((el) => animateCounter(el));

  /* =========================================================
     4. CARD MOUSE RADIAL SHEEN
  ========================================================= */
  document.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
    });
  });

  /* =========================================================
     5. INTERACTIVE VEHICLE DIAGNOSTIC HOTSPOTS
  ========================================================= */
  const diagnosticNodes = {
    engine: {
      code: 'NODE: ENGINE-01',
      category: 'СИЛОВОЙ АГРЕГАТ',
      time: '40–60 мин',
      title: 'Диагностика, эндоскопия и ремонт ДВС',
      desc: 'Проверяем компрессию, состояние цилиндров видеоэндоскопом, фазы ГРМ и утечки масла. Устраняем масложор на Camry, Tucson, K5 и турбомоторах.',
      checks: [
        'Видеоэндоскопия камеры сгорания с фото',
        'Замер давления масла и топливной рампы',
        'Проверка цепи/ремня ГРМ, сальников и КВКГ',
      ],
      price: 'от 8 000 ₸',
      calcKey: 'inspection',
    },
    cooling: {
      code: 'NODE: CLIMATE-45C',
      category: 'ОХЛАЖДЕНИЕ И КЛИМАТ',
      time: '60 мин',
      title: 'Кондиционер и промывка радиаторов к +45°C',
      desc: 'Критично для пробок в Шымкенте летом: вымываем пух и пыль между радиаторами, проводим опрессовку азотом и заправляем чистым фреоном R134a.',
      checks: [
        'Вакуумация и поиск микроутечек ультрафиолетом',
        'Замер температуры воздуха на дефлекторе',
        'Промывка радиаторов ДВС и кондиционера со снятием',
      ],
      price: 'от 12 000 ₸',
      calcKey: 'ac',
    },
    transmission: {
      code: 'NODE: TRANS-AT',
      category: 'ТРАНСМИССИЯ И АКПП',
      time: '45 мин',
      title: 'Адаптация и аппаратная замена масла АКПП',
      desc: 'Убираем пинки при переключении, проверяем температуру ATF, меняем фильтр и прокладку поддона на автоматической установке без смешивания.',
      checks: [
        'Тест гидроблока и коррекций давления',
        'Проверка состояния масла и магнитов поддона',
        'Полная замена ATF на установке с контролем уровня',
      ],
      price: 'от 11 000 ₸',
      calcKey: 'oil',
    },
    electronics: {
      code: 'NODE: ECU-SCAN',
      category: 'АВТОЭЛЕКТРИКА И ЭБУ',
      time: '35 мин',
      title: 'Дилерская компьютерная диагностика 42 систем',
      desc: 'Читаем параметры в реальном времени (топливные коррекции, датчики ABS, SRS, гибридная батарея), находим обрывы проводки и утечки тока.',
      checks: [
        'Сканирование Techstream / GDS / Xentry / Bosch',
        'Проверка состояния АКБ, генератора и стартера',
        'Осциллограмма датчиков коленвала и зажигания',
      ],
      price: '6 000 ₸',
      calcKey: 'diag',
    },
    brakes: {
      code: 'NODE: BRAKE-SYS',
      category: 'ТОРМОЗНАЯ СИСТЕМА',
      time: '50–70 мин',
      title: 'Проточка дисков и ревизия суппортов',
      desc: 'Устраняем биение руля и скрип при торможении. Протачиваем тормозные диски прямо на ступице без снятия, смазываем направляющие термостойкой пастой.',
      checks: [
        'Замер толщины дисков и биения индикатором',
        'Проверка влажности тормозной жидкости DOT4',
        'Чистка и смазка направляющих суппортов',
      ],
      price: 'от 7 500 ₸',
      calcKey: 'brakes',
    },
    suspension: {
      code: 'NODE: CHASSIS-3D',
      category: 'ХОДОВАЯ И 3D-РАЗВАЛ',
      time: '50 мин',
      title: 'Диагностика подвески и 3D развал-схождение',
      desc: 'Выявляем любые стуки шаровых, рулевых наконечников и сайлентблоков. Выставляем углы колёс на лазерном 3D-стенде с распечаткой «до/после».',
      checks: [
        'Проверка люфтов рулевой рейки и рычагов',
        'Осмотр амортизаторов, пыльников ШРУС и подшипников',
        'Регулировка схождения и развала на 3D-стенде',
      ],
      price: 'от 8 500 ₸',
      calcKey: 'alignment',
    },
  };

  let activeDiagnosticNode = 'engine';
  const hotspots = document.querySelectorAll('.hotspot');
  const nodePills = document.querySelectorAll('.node-pill');
  const detailElements = {
    code: document.getElementById('activeNodeCode'),
    category: document.getElementById('detailCategory'),
    time: document.getElementById('detailTime'),
    title: document.getElementById('detailTitle'),
    desc: document.getElementById('detailDesc'),
    checks: document.getElementById('detailChecks'),
    price: document.getElementById('detailPrice'),
  };

  const setActiveNode = (nodeKey) => {
    const data = diagnosticNodes[nodeKey];
    if (!data) return;
    activeDiagnosticNode = nodeKey;

    hotspots.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.node === nodeKey));
    nodePills.forEach((pill) => pill.classList.toggle('is-active', pill.dataset.node === nodeKey));

    if (detailElements.code) detailElements.code.textContent = data.code;
    if (detailElements.category) detailElements.category.textContent = data.category;
    if (detailElements.time) detailElements.time.textContent = data.time;
    if (detailElements.title) detailElements.title.textContent = data.title;
    if (detailElements.desc) detailElements.desc.textContent = data.desc;
    if (detailElements.price) detailElements.price.textContent = data.price;
    if (detailElements.checks) {
      detailElements.checks.innerHTML = data.checks
        .map((text) => `<div class="check-item">${text}</div>`)
        .join('');
    }
  };

  hotspots.forEach((btn) => {
    btn.addEventListener('click', () => setActiveNode(btn.dataset.node));
  });
  nodePills.forEach((pill) => {
    pill.addEventListener('click', () => setActiveNode(pill.dataset.node));
  });

  /* =========================================================
     6. INTERACTIVE CALCULATOR
  ========================================================= */
  const classButtons = document.querySelectorAll('.class-btn');
  const serviceCheckboxes = document.querySelectorAll('#calcServicesList input[type="checkbox"]');
  const firstVisitToggle = document.getElementById('firstVisitToggle');
  const calcTotalDisplay = document.getElementById('calcTotalDisplay');
  const calcCountDisplay = document.getElementById('calcCountDisplay');
  const calcTimeDisplay = document.getElementById('calcTimeDisplay');
  const calcSelectedTags = document.getElementById('calcSelectedTags');
  const summaryClassLabel = document.getElementById('summaryClassLabel');
  const calcDiscountNote = document.getElementById('calcDiscountNote');

  let currentMultiplier = 1;
  let currentClassName = 'Седан / Хэтчбек';
  let displayedTotal = 6000;
  let currentFormattedTotal = '6 000 ₸';
  let currentSelectedNames = ['Компьютерная диагностика 42 систем'];

  const formatTenge = (num) => `${Math.round(num).toLocaleString('ru-RU')} ₸`;

  const animatePriceNumber = (targetValue) => {
    const startValue = displayedTotal;
    const startTime = performance.now();
    const duration = 280;

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = startValue + (targetValue - startValue) * eased;
      if (calcTotalDisplay) calcTotalDisplay.textContent = formatTenge(val);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        displayedTotal = targetValue;
        currentFormattedTotal = formatTenge(targetValue);
      }
    };

    requestAnimationFrame(step);
  };

  const updateCalculator = () => {
    let rawTotal = 0;
    let totalMins = 0;
    const selected = [];

    serviceCheckboxes.forEach((cb) => {
      const basePrice = Number(cb.dataset.price || 0);
      const scaledPrice = Math.round((basePrice * currentMultiplier) / 500) * 500;
      const optionEl = cb.closest('.calc-option');
      const priceLabel = optionEl?.querySelector('.calc-option-price');
      if (priceLabel) priceLabel.textContent = formatTenge(scaledPrice);

      if (cb.checked) {
        rawTotal += scaledPrice;
        totalMins += Number(cb.dataset.mins || 0);
        const titleEl = optionEl?.querySelector('.calc-option-info strong');
        if (titleEl) selected.push(titleEl.textContent.trim());
      }
    });

    const hasDiscount = Boolean(firstVisitToggle && firstVisitToggle.checked);
    const finalTotal = hasDiscount ? Math.round((rawTotal * 0.9) / 100) * 100 : rawTotal;
    currentSelectedNames = selected;

    if (summaryClassLabel) summaryClassLabel.textContent = currentClassName;
    if (calcCountDisplay) calcCountDisplay.textContent = String(selected.length);

    if (calcTimeDisplay) {
      if (totalMins === 0) {
        calcTimeDisplay.textContent = '0 мин';
      } else if (totalMins < 60) {
        calcTimeDisplay.textContent = `~${totalMins} мин`;
      } else {
        const hrs = Math.floor(totalMins / 60);
        const mins = totalMins % 60;
        calcTimeDisplay.textContent = mins > 0 ? `~${hrs} ч ${mins} м` : `~${hrs} ч`;
      }
    }

    if (calcDiscountNote) {
      calcDiscountNote.textContent =
        selected.length === 0
          ? 'Выберите хотя бы одну услугу'
          : hasDiscount
          ? 'Включает скидку 10% на первый визит'
          : 'Базовый прайс без скидки';
      calcDiscountNote.style.color = hasDiscount && selected.length > 0 ? 'var(--success)' : 'var(--text-secondary)';
    }

    if (calcSelectedTags) {
      calcSelectedTags.innerHTML = selected
        .map((name) => `<span class="selected-tag">${name}</span>`)
        .join('');
    }

    animatePriceNumber(finalTotal);
  };

  classButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      classButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentMultiplier = Number(btn.dataset.multiplier || 1);
      currentClassName = btn.dataset.className || 'Седан / Хэтчбек';
      updateCalculator();
    });
  });

  serviceCheckboxes.forEach((cb) => cb.addEventListener('change', updateCalculator));
  if (firstVisitToggle) firstVisitToggle.addEventListener('change', updateCalculator);
  updateCalculator();

  // Quick-add from Service Cards into Calculator
  document.querySelectorAll('.select-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetVal = btn.dataset.calcId;
      const checkbox = document.querySelector(`#calcServicesList input[value="${targetVal}"]`);
      if (checkbox) {
        checkbox.checked = true;
        updateCalculator();
      }
      document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* =========================================================
     7. PROCESS STEPPER
  ========================================================= */
  const processData = [
    {
      badge: 'ЭТАП 01 · КОНТРОЛЬ ПРИЁМКИ',
      text: 'Сразу после звонка за вами закрепляется персональный мастер-приёмщик и отдельный подъёмник. В зоне ожидания есть кофе, быстрый Wi-Fi и панорамное окно в ремонтный цех.',
    },
    {
      badge: 'ЭТАП 02 · ВИДЕО-ФИКСАЦИЯ',
      text: 'Пока автомобиль на подъёмнике, мастер снимает крупным планом люфты, течи и состояние тормозов, отправляя видео вам в WhatsApp с понятным объяснением без сложных терминов.',
    },
    {
      badge: 'ЭТАП 03 · ЧЕСТНАЯ СМЕТА',
      text: 'Согласовываем стоимость деталей и работ в мессенджере до начала разборки. Вы сами выбираете: оригинал Toyota/Hyundai или качественный сертифицированный аналог.',
    },
    {
      badge: 'ЭТАП 04 · ВЫДАЧА И ГАРАНТИЯ',
      text: 'Проводим контрольный заезд, выдаём заказ-наряд с печатью и гарантией 12 месяцев (или 20 000 км). Принимаем Kaspi QR, карты и безналичный расчёт.',
    },
  ];

  const processSteps = document.querySelectorAll('.process-step');
  const spotlightBadge = document.getElementById('spotlightBadge');
  const spotlightText = document.getElementById('spotlightText');

  processSteps.forEach((stepBtn) => {
    stepBtn.addEventListener('click', () => {
      const idx = Number(stepBtn.dataset.step || 0);
      processSteps.forEach((s) => s.classList.remove('is-active'));
      stepBtn.classList.add('is-active');
      if (spotlightBadge && processData[idx]) spotlightBadge.textContent = processData[idx].badge;
      if (spotlightText && processData[idx]) spotlightText.textContent = processData[idx].text;
    });
  });

  /* =========================================================
     8. SHYMKENT ROUTE MAP SWITCHER
  ========================================================= */
  const routeDetails = {
    nursat: {
      eta: 'ETA: 12 МИН',
      text: 'Выезд по пр. Байдибек би → поворот на ул. Рыскулова → съезд на Тамерлановское шоссе, 48Б. Свободный правый заезд на территорию.',
    },
    plaza: {
      eta: 'ETA: 9 МИН',
      text: 'От Shymkent Plaza двигайтесь по пр. Тауке Хана в сторону ул. Рыскулова, далее выезд на Тамерлановское шоссе, 48Б (300 м после кольца).',
    },
    mkr11: {
      eta: 'ETA: 15 МИН',
      text: 'Из 11-го микрорайона по ул. Рыскулова прямо в сторону Тамерлановского шоссе — без сложных разворотов, заезд сразу за АЗС.',
    },
  };

  const routeButtons = document.querySelectorAll('.route-btn');
  const mapEtaBadge = document.getElementById('mapEtaBadge');
  const routeDescription = document.getElementById('routeDescription');
  const mapRoutePaths = document.querySelectorAll('.map-route-path');

  routeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.route;
      routeButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      mapRoutePaths.forEach((path) => {
        path.classList.remove('is-active');
        if (path.id === `routePath-${key}`) {
          // Force animation restart for crisp SVG stroke draw
          void path.getBoundingClientRect();
          path.classList.add('is-active');
        }
      });

      if (routeDetails[key]) {
        if (mapEtaBadge) mapEtaBadge.textContent = routeDetails[key].eta;
        if (routeDescription) routeDescription.textContent = routeDetails[key].text;
      }
    });
  });

  /* =========================================================
     9. FAQ ACCORDION
  ========================================================= */
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* =========================================================
     10. BOOKING MODAL & FORM VALIDATION
  ========================================================= */
  const bookingModal = document.getElementById('bookingModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const successCloseBtn = document.getElementById('successCloseBtn');
  const bookingFormView = document.getElementById('bookingFormView');
  const bookingSuccessView = document.getElementById('bookingSuccessView');
  const bookingForm = document.getElementById('bookingForm');
  const modalEstimateBanner = document.getElementById('modalEstimateBanner');
  const modalEstimateText = document.getElementById('modalEstimateText');
  const serviceComment = document.getElementById('serviceComment');
  const formError = document.getElementById('formError');

  let activeBookingSummary = '';

  const openModal = (prefillText = '', estimateStr = '') => {
    if (!bookingModal) return;
    bookingModal.hidden = false;
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (bookingFormView) bookingFormView.hidden = false;
    if (bookingSuccessView) bookingSuccessView.hidden = true;
    if (formError) formError.hidden = true;

    activeBookingSummary = estimateStr;
    if (estimateStr && modalEstimateBanner && modalEstimateText) {
      modalEstimateBanner.hidden = false;
      modalEstimateText.textContent = estimateStr;
    } else if (modalEstimateBanner) {
      modalEstimateBanner.hidden = true;
    }

    if (prefillText && serviceComment) {
      serviceComment.value = prefillText;
    }
  };

  const closeModal = () => {
    if (!bookingModal) return;
    bookingModal.hidden = true;
    bookingModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.open-booking-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal());
  });

  document.getElementById('inspectorBookBtn')?.addEventListener('click', () => {
    const node = diagnosticNodes[activeDiagnosticNode];
    openModal(`Интересует: ${node.title}`, `${node.title} (${node.price})`);
  });

  document.getElementById('calcProceedBtn')?.addEventListener('click', () => {
    const servicesText = currentSelectedNames.length
      ? currentSelectedNames.join(', ')
      : 'Консультация мастера';
    openModal(
      `Класс: ${currentClassName}. Работы: ${servicesText}`,
      `${currentClassName} · ${currentFormattedTotal}`
    );
  });

  closeModalBtn?.addEventListener('click', closeModal);
  successCloseBtn?.addEventListener('click', closeModal);

  bookingModal?.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookingModal && !bookingModal.hidden) closeModal();
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const car = document.getElementById('carModel').value.trim();
    const slot = document.getElementById('visitSlot').value;

    if (name.length < 2 || phone.replace(/\D/g, '').length < 10 || car.length < 2) {
      if (formError) {
        formError.textContent = 'Пожалуйста, укажите имя, корректный номер телефона и модель автомобиля.';
        formError.hidden = false;
      }
      return;
    }

    const ticketCode = `#SHY-${Math.floor(4100 + Math.random() * 5800)}`;
    document.getElementById('ticketId').textContent = ticketCode;
    document.getElementById('ticketCar').textContent = car;
    document.getElementById('ticketSlot').textContent = slot;
    document.getElementById('ticketEstimate').textContent = activeBookingSummary || 'Согласование на месте';

    if (bookingFormView) bookingFormView.hidden = true;
    if (bookingSuccessView) bookingSuccessView.hidden = false;
    bookingForm.reset();
  });
});
