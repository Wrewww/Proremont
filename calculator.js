(() => {
  'use strict';

  const root = document.documentElement;
  const page = document.getElementById('page');
  let scrollTicking = false;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function updateWallScroll() {
    scrollTicking = false;
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const progress = clamp(window.scrollY / maxScroll, 0, 1);
    root.style.setProperty('--wall-shift', `${Math.round(progress * 260)}px`);
    root.style.setProperty('--wall-tilt', `${(progress - 0.5) * 1.4}deg`);
  }

  function requestWallUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(updateWallScroll);
  }

  updateWallScroll();
  window.addEventListener('scroll', requestWallUpdate, { passive: true });
  window.addEventListener('resize', requestWallUpdate);

  if (page) {
    page.classList.add('ready');
  }

  const serviceGroups = [
    {
      category: 'Розетки и выключатели',
      items: [
        ['Монтаж одинарной розетки', 850, 'Подрозетник, механизм и подключение точки.'],
        ['Монтаж двойной розетки', 1150, 'Две точки в одном блоке с подключением.'],
        ['Монтаж блока 3 розетки', 1650, 'Аккуратный блок для кухни, ТВ или рабочего места.'],
        ['Монтаж блока 4 розетки', 2100, 'Расширенный блок под технику или кабинет.'],
        ['Замена существующей розетки', 500, 'Демонтаж старой и установка новой розетки.'],
        ['Монтаж выключателя 1 клавиша', 700, 'Подключение простой линии света.'],
        ['Монтаж выключателя 2 клавиши', 850, 'Раздельное управление группами освещения.'],
        ['Монтаж проходного выключателя', 1200, 'Управление светом из двух мест.'],
        ['Монтаж диммера', 1300, 'Регулировка яркости совместимых светильников.'],
        ['Установка влагозащищенной розетки', 1200, 'Точка для санузла, балкона или улицы.']
      ]
    },
    {
      category: 'Освещение',
      items: [
        ['Монтаж потолочного светильника', 900, 'Установка и подключение готового прибора.'],
        ['Монтаж люстры до 10 кг', 1800, 'Крепление, сборка и подключение люстры.'],
        ['Монтаж бра', 900, 'Настенный светильник с подключением.'],
        ['Монтаж трекового светильника', 1600, 'Светильник или секция трека.'],
        ['Монтаж LED-ленты 1 м', 650, 'Подключение ленты без стоимости профиля.'],
        ['Установка блока питания LED', 900, 'Подключение и размещение драйвера.'],
        ['Монтаж точечного светильника', 600, 'Врезка и подключение одной точки.'],
        ['Разводка группы света', 1800, 'Линия освещения с распределением по точкам.'],
        ['Монтаж датчика движения', 1300, 'Автоматическое включение света.'],
        ['Монтаж подсветки рабочей зоны', 2200, 'Подключение кухни или декоративной зоны.']
      ]
    },
    {
      category: 'Электрощит',
      items: [
        ['Сборка квартирного щита до 12 модулей', 8500, 'Автоматы, УЗО и маркировка линий.'],
        ['Сборка квартирного щита до 24 модулей', 14500, 'Щит для средней квартиры с группами.'],
        ['Сборка квартирного щита до 36 модулей', 21000, 'Расширенный щит с запасом модулей.'],
        ['Монтаж автомата защиты', 900, 'Установка и подключение одного автомата.'],
        ['Монтаж УЗО или дифавтомата', 1300, 'Защита линии от утечек и перегрузок.'],
        ['Монтаж реле напряжения', 1800, 'Защита техники от скачков напряжения.'],
        ['Маркировка линий в щите', 1800, 'Подписи групп, понятная схема эксплуатации.'],
        ['Переборка старого щита', 6500, 'Наведение порядка и проверка соединений.'],
        ['Установка накладного бокса', 2200, 'Монтаж корпуса щита на стену.'],
        ['Установка встраиваемого бокса', 3500, 'Подготовка ниши и посадка корпуса.']
      ]
    },
    {
      category: 'Проводка и трассы',
      items: [
        ['Прокладка кабеля по потолку 1 м', 180, 'Открытая трасса с креплением.'],
        ['Прокладка кабеля в штробе 1 м', 320, 'Трасса в стене с укладкой кабеля.'],
        ['Штробление газоблока 1 м', 300, 'Канал под кабель в мягком блоке.'],
        ['Штробление кирпича 1 м', 450, 'Канал под кабель в кирпичной стене.'],
        ['Штробление бетона 1 м', 650, 'Канал под кабель в бетоне.'],
        ['Монтаж гофры 1 м', 160, 'Защитная гофра для линии.'],
        ['Монтаж кабель-канала 1 м', 260, 'Открытая аккуратная линия в коробе.'],
        ['Монтаж распределительной коробки', 900, 'Коробка с коммутацией линии.'],
        ['Коммутация распределительной коробки', 1200, 'Соединение групп с проверкой.'],
        ['Протяжка кабеля в трубе 1 м', 230, 'Работа с уже подготовленным каналом.']
      ]
    },
    {
      category: 'Слаботочные линии',
      items: [
        ['Прокладка интернет-кабеля 1 м', 140, 'Линия витой пары до точки подключения.'],
        ['Монтаж интернет-розетки', 900, 'RJ-45 розетка с обжимом и проверкой.'],
        ['Обжим коннектора RJ-45', 250, 'Коннектор для роутера, ТВ или ПК.'],
        ['Прокладка ТВ-кабеля 1 м', 140, 'Коаксиальная линия до ТВ-зоны.'],
        ['Монтаж ТВ-розетки', 850, 'Установка и подключение ТВ-точки.'],
        ['Прокладка домофонного кабеля 1 м', 160, 'Линия до панели или монитора.'],
        ['Монтаж видеодомофона', 3200, 'Подключение монитора и проверка вызова.'],
        ['Монтаж роутер-бокса', 1800, 'Аккуратное место под роутер и питание.'],
        ['Прокладка кабеля камеры 1 м', 180, 'Питание и сигнал для видеонаблюдения.'],
        ['Монтаж внутренней камеры', 2600, 'Установка и базовое подключение камеры.']
      ]
    },
    {
      category: 'Кухня и техника',
      items: [
        ['Линия для варочной панели', 4200, 'Отдельная силовая линия до кухни.'],
        ['Линия для духового шкафа', 3600, 'Отдельная линия под духовку.'],
        ['Линия для посудомоечной машины', 3200, 'Питание с защитой для ПММ.'],
        ['Линия для стиральной машины', 3200, 'Питание с защитой для санузла или кухни.'],
        ['Линия для кондиционера', 3800, 'Питание внутреннего блока кондиционера.'],
        ['Монтаж розетки 32А', 1600, 'Силовая точка для мощной техники.'],
        ['Подключение варочной панели', 2200, 'Подключение кабеля к панели.'],
        ['Подключение духового шкафа', 1800, 'Подключение техники к линии.'],
        ['Подключение вытяжки', 1200, 'Питание и проверка работы вытяжки.'],
        ['Блок розеток на фартуке', 2600, 'Группа рабочих розеток кухни.']
      ]
    },
    {
      category: 'Диагностика и ремонт',
      items: [
        ['Выезд и диагностика', 1500, 'Поиск причины неисправности на объекте.'],
        ['Поиск обрыва линии', 2200, 'Локализация повреждённого участка.'],
        ['Поиск короткого замыкания', 2500, 'Проверка линии и проблемных точек.'],
        ['Замена автомата', 900, 'Снятие старого и установка нового автомата.'],
        ['Замена УЗО', 1300, 'Замена устройства защитного отключения.'],
        ['Ремонт распределительной коробки', 1800, 'Восстановление соединений и изоляции.'],
        ['Восстановление розеточной группы', 2200, 'Проверка и ремонт нескольких точек.'],
        ['Проверка заземления', 1800, 'Контроль наличия и качества PE-линии.'],
        ['Тепловизионный осмотр щита', 3000, 'Поиск перегрева соединений и аппаратов.'],
        ['Прозвонка кабельных линий', 1500, 'Проверка целостности и назначения кабелей.']
      ]
    },
    {
      category: 'Дом, улица и балкон',
      items: [
        ['Уличная розетка', 1800, 'Влагозащищённая точка с подключением.'],
        ['Уличный светильник', 1800, 'Монтаж фасадного или дворового света.'],
        ['Линия для ворот', 4200, 'Питание автоматики ворот.'],
        ['Линия для насоса', 3800, 'Питание насосного оборудования.'],
        ['Линия для бани', 6500, 'Прокладка отдельного питания до строения.'],
        ['Монтаж заземляющего проводника 1 м', 260, 'Прокладка PE-линии по объекту.'],
        ['Монтаж контура заземления', 15500, 'Комплект работ по заземлению частного дома.'],
        ['Монтаж датчика освещенности', 1600, 'Автоматическое включение уличного света.'],
        ['Монтаж влагозащищенной коробки', 1100, 'Защита соединений на улице или балконе.'],
        ['Питание теплого пола на балконе', 3200, 'Линия и подключение регулятора.']
      ]
    },
    {
      category: 'Чистовой монтаж',
      items: [
        ['Установка рамки розетки', 250, 'Финишная сборка декоративной рамки.'],
        ['Установка механизма розетки', 450, 'Финишная посадка и подключение механизма.'],
        ['Установка механизма выключателя', 450, 'Финишная посадка выключателя.'],
        ['Установка терморегулятора', 1200, 'Подключение регулятора теплого пола.'],
        ['Монтаж вентилятора в санузле', 1800, 'Установка и подключение вытяжного вентилятора.'],
        ['Установка звонка', 900, 'Подключение кнопки и звонкового блока.'],
        ['Установка дверного датчика', 900, 'Подключение датчика открытия.'],
        ['Подключение полотенцесушителя', 1800, 'Электрическое подключение прибора.'],
        ['Финишная проверка квартиры', 3500, 'Проверка групп, щита, света и розеток.'],
        ['Составление схемы линий', 3000, 'Фиксация групп и расположения точек.']
      ]
    },
    {
      category: 'Проект и комплекс',
      items: [
        ['План электрики 1-комнатной квартиры', 7000, 'Схема точек, линий и щита.'],
        ['План электрики 2-комнатной квартиры', 10000, 'Расширенная схема для двух комнат.'],
        ['План электрики 3-комнатной квартиры', 13500, 'Проработка групп и сценариев света.'],
        ['План электрики частного дома', 22000, 'Схема по этажам, щитам и нагрузкам.'],
        ['Черновая электрика студии', 45000, 'Базовый комплекс работ без материалов.'],
        ['Черновая электрика 1-комнатной квартиры', 65000, 'Разводка линий и подготовка точек.'],
        ['Черновая электрика 2-комнатной квартиры', 95000, 'Комплексная разводка под ремонт.'],
        ['Черновая электрика 3-комнатной квартиры', 130000, 'Расширенный комплекс по квартире.'],
        ['Электрика кухни под ключ', 28000, 'Линии, точки, свет и силовая техника.'],
        ['Авторский контроль электромонтажа', 5000, 'Проверка работ и решений на объекте.']
      ]
    }
  ];

  const services = serviceGroups.flatMap((group, groupIndex) => (
    group.items.map((item, itemIndex) => ({
      id: `service-${groupIndex + 1}-${itemIndex + 1}`,
      category: group.category,
      title: item[0],
      price: item[1],
      description: item[2]
    }))
  ));

  const serviceSearch = document.getElementById('serviceSearch');
  const categoryFilter = document.getElementById('categoryFilter');
  const estimateGrid = document.getElementById('estimateGrid');
  const estimateList = document.getElementById('estimateList');
  const estimateTotal = document.getElementById('estimateTotal');
  const clearEstimate = document.getElementById('clearEstimate');
  const estimate = new Map();
  let activeCategory = serviceGroups[0] ? serviceGroups[0].category : '';
  let enteringServiceId = null;
  const removingServices = new Set();

  function formatMoney(value) {
    return new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
  }

  function renderCategories() {
    const query = serviceSearch.value.trim().toLowerCase();

    categoryFilter.innerHTML = serviceGroups.map(group => {
      const groupServices = services.filter(service => {
        if (service.category !== group.category) return false;
        return !query
          || service.title.toLowerCase().includes(query)
          || service.description.toLowerCase().includes(query)
          || service.category.toLowerCase().includes(query);
      });
      const count = groupServices.length;
      const active = group.category === activeCategory ? ' active' : '';
      const mobileServices = active ? `
        <div class="mobile-service-list">
          ${groupServices.length ? groupServices.map(service => `
            <button class="mobile-service-item" type="button" data-add-service="${service.id}">
              <span>
                <strong>${service.title}</strong>
                <small>${service.description}</small>
              </span>
              <b>${formatMoney(service.price)}</b>
            </button>
          `).join('') : '<div class="mobile-service-empty">В этом разделе по запросу услуг не найдено.</div>'}
        </div>
      ` : '';

      return `
        <article class="calc-category-card${active}">
          <button class="calc-category-toggle" type="button" data-category="${group.category}" aria-expanded="${group.category === activeCategory}">
            <span>
              <strong>${group.category}</strong>
              <em>${count} услуг</em>
            </span>
            <i aria-hidden="true">+</i>
          </button>
          ${mobileServices}
        </article>
      `;
    }).join('');
  }

  function getFilteredServices() {
    const query = serviceSearch.value.trim().toLowerCase();

    return services.filter(service => {
      const inCategory = query ? true : (!activeCategory || service.category === activeCategory);
      const inSearch = !query
        || service.title.toLowerCase().includes(query)
        || service.description.toLowerCase().includes(query)
        || service.category.toLowerCase().includes(query);

      return inCategory && inSearch;
    });
  }

  function renderServices() {
    const filtered = getFilteredServices();
    const query = serviceSearch.value.trim();
    document.body.classList.toggle('calculator-search-active', Boolean(query));

    if (!filtered.length) {
      estimateGrid.innerHTML = '<div class="estimate-empty">В этом разделе по запросу услуг не найдено.</div>';
      return;
    }

    estimateGrid.innerHTML = filtered.map(service => `
      <article class="estimate-card">
        <div class="estimate-card-top">
          <span class="estimate-category">${service.category}</span>
          <strong class="estimate-price">${formatMoney(service.price)}</strong>
        </div>
        <h3>${service.title}</h3>
        <p>${service.description}</p>
        <button class="estimate-add" type="button" data-add-service="${service.id}">Добавить</button>
      </article>
    `).join('');
  }

  function addService(serviceId) {
    const service = services.find(item => item.id === serviceId);
    if (!service) return;

    const current = estimate.get(serviceId);
    if (current) estimate.delete(serviceId);
    estimate.set(serviceId, {
      service,
      qty: current ? current.qty + 1 : 1
    });

    enteringServiceId = serviceId;
    renderEstimate();
    window.setTimeout(() => {
      if (enteringServiceId === serviceId) enteringServiceId = null;
    }, 360);
  }

  function changeQuantity(serviceId, delta) {
    const current = estimate.get(serviceId);
    if (!current) return;

    const nextQty = current.qty + delta;
    if (nextQty <= 0) {
      removeService(serviceId);
      return;
    } else {
      estimate.set(serviceId, {
        service: current.service,
        qty: nextQty
      });
    }

    renderEstimate();
  }

  function removeService(serviceId) {
    if (!estimate.has(serviceId) || removingServices.has(serviceId)) return;

    const row = estimateList.querySelector(`[data-estimate-id="${serviceId}"]`);
    removingServices.add(serviceId);

    if (row) {
      row.classList.add('estimate-row-leave');
      window.setTimeout(() => {
        estimate.delete(serviceId);
        removingServices.delete(serviceId);
        renderEstimate();
      }, 300);
      return;
    }

    estimate.delete(serviceId);
    removingServices.delete(serviceId);
    renderEstimate();
  }

  function renderEstimate() {
    const rows = [...estimate.entries()].reverse();

    if (!rows.length) {
      estimateList.innerHTML = '<div class="estimate-empty">Добавьте услуги из каталога. Их можно добавлять повторно или менять количество кнопками.</div>';
      estimateTotal.textContent = formatMoney(0);
      return;
    }

    let total = 0;
    estimateList.innerHTML = rows.map(([serviceId, row]) => {
      const sum = row.service.price * row.qty;
      total += sum;

      return `
        <div class="estimate-row${serviceId === enteringServiceId ? ' estimate-row-enter' : ''}${removingServices.has(serviceId) ? ' estimate-row-leave' : ''}" data-estimate-id="${serviceId}">
          <strong class="estimate-row-title">${row.service.title}</strong>
          <div class="estimate-row-bottom">
            <span>${formatMoney(row.service.price)} за ед.</span>
            <strong>${formatMoney(sum)}</strong>
          </div>
          <div class="estimate-row-bottom">
            <div class="qty-control" aria-label="Количество">
              <button type="button" data-qty-minus="${serviceId}" aria-label="Уменьшить">-</button>
              <span>${row.qty}</span>
              <button type="button" data-qty-plus="${serviceId}" aria-label="Увеличить">+</button>
            </div>
            <button class="remove-line" type="button" data-remove-service="${serviceId}" aria-label="Удалить услугу">Удалить</button>
          </div>
        </div>
      `;
    }).join('');

    estimateTotal.textContent = formatMoney(total);
  }

  document.addEventListener('click', event => {
    const addButton = event.target.closest('[data-add-service]');
    if (addButton) {
      addService(addButton.dataset.addService);
      addButton.classList.add('is-added');
      window.setTimeout(() => addButton.classList.remove('is-added'), 1100);
      return;
    }

    const plusButton = event.target.closest('[data-qty-plus]');
    if (plusButton) {
      changeQuantity(plusButton.dataset.qtyPlus, 1);
      return;
    }

    const minusButton = event.target.closest('[data-qty-minus]');
    if (minusButton) {
      changeQuantity(minusButton.dataset.qtyMinus, -1);
      return;
    }

    const removeButton = event.target.closest('[data-remove-service]');
    if (removeButton) {
      removeService(removeButton.dataset.removeService);
    }
  });

  clearEstimate.addEventListener('click', () => {
    const rows = estimateList.querySelectorAll('.estimate-row');
    if (!rows.length) {
      estimate.clear();
      renderEstimate();
      return;
    }

    rows.forEach(row => row.classList.add('estimate-row-leave'));
    window.setTimeout(() => {
      estimate.clear();
      removingServices.clear();
      renderEstimate();
    }, 300);
  });

  serviceSearch.addEventListener('input', () => {
    renderCategories();
    renderServices();
  });
  categoryFilter.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;

    activeCategory = activeCategory === button.dataset.category ? '' : button.dataset.category;
    serviceSearch.value = '';
    renderCategories();
    renderServices();
  });

  renderCategories();
  renderServices();
  renderEstimate();
})();
