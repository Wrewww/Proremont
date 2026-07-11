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
      category: 'Щит и защитная автоматика',
      items: [
        ['Установка автомата однополюсного', 570, 'Единица: шт. Монтаж и подключение модульного автомата.'],
        ['Установка автомата двухполюсного', 700, 'Единица: шт. Подключение двухполюсной защиты линии.'],
        ['Установка автомата трехполюсного', 810, 'Единица: шт. Монтаж трехполюсного автомата.'],
        ['Установка УЗО двухполюсного', 760, 'Единица: шт. Защита линии от токов утечки.'],
        ['Установка УЗО четырехполюсного', 980, 'Единица: шт. Защита трехфазной группы.'],
        ['Установка электросчетчика однофазного', 2600, 'Единица: шт. Установка однофазного счетчика.'],
        ['Установка электросчетчика трехфазного', 3500, 'Единица: шт. Установка трехфазного счетчика.'],
        ['Монтаж наружного электрощита', 1300, 'Единица: шт. Накладной корпус электрощита.'],
        ['Монтаж внутреннего электрощита на 8 модулей в гипсокартоне', 2100, 'Единица: шт. Встраиваемый щит до 8 модулей.'],
        ['Монтаж внутреннего электрощита на 8 модулей в кирпиче', 2700, 'Единица: шт. Встраиваемый щит до 8 модулей.'],
        ['Монтаж внутреннего электрощита на 8 модулей в бетоне', 3300, 'Единица: шт. Встраиваемый щит до 8 модулей.'],
        ['Монтаж внутреннего электрощита на 12 модулей в гипсокартоне', 2600, 'Единица: шт. Встраиваемый щит до 12 модулей.'],
        ['Монтаж внутреннего электрощита на 12 модулей в кирпиче', 3600, 'Единица: шт. Встраиваемый щит до 12 модулей.'],
        ['Монтаж внутреннего электрощита на 12 модулей в бетоне', 4800, 'Единица: шт. Встраиваемый щит до 12 модулей.'],
        ['Монтаж внутреннего электрощита на 18 модулей в гипсокартоне', 3100, 'Единица: шт. Встраиваемый щит до 18 модулей.'],
        ['Монтаж внутреннего электрощита на 18 модулей в кирпиче', 4500, 'Единица: шт. Встраиваемый щит до 18 модулей.'],
        ['Монтаж внутреннего электрощита на 18 модулей в бетоне', 5800, 'Единица: шт. Встраиваемый щит до 18 модулей.'],
        ['Монтаж внутреннего электрощита на 24 модуля в гипсокартоне', 3600, 'Единица: шт. Встраиваемый щит до 24 модулей.'],
        ['Монтаж внутреннего электрощита на 24 модуля в кирпиче', 5200, 'Единица: шт. Встраиваемый щит до 24 модулей.'],
        ['Монтаж внутреннего электрощита на 24 модуля в бетоне', 6600, 'Единица: шт. Встраиваемый щит до 24 модулей.'],
        ['Монтаж внутреннего электрощита на 36 модулей в гипсокартоне', 4100, 'Единица: шт. Встраиваемый щит до 36 модулей.'],
        ['Монтаж внутреннего электрощита на 36 модулей в кирпиче', 6700, 'Единица: шт. Встраиваемый щит до 36 модулей.'],
        ['Монтаж внутреннего электрощита на 36 модулей в бетоне', 8200, 'Единица: шт. Встраиваемый щит до 36 модулей.'],
        ['Монтаж внутреннего электрощита на 54 модуля в гипсокартоне', 4600, 'Единица: шт. Встраиваемый щит до 54 модулей.'],
        ['Монтаж внутреннего электрощита на 54 модуля в кирпиче', 8200, 'Единица: шт. Встраиваемый щит до 54 модулей.'],
        ['Монтаж внутреннего электрощита на 54 модуля в бетоне', 10500, 'Единица: шт. Встраиваемый щит до 54 модулей.']
      ]
    },
    {
      category: 'Кабель, гофра и кабель-канал',
      items: [
        ['Протяжка кабеля в гофре', 95, 'Единица: м.п. Протяжка кабеля в подготовленной гофре.'],
        ['Монтаж короба (кабель-канала) 20 x 40 мм', 150, 'Единица: м.п. Открытая прокладка в коробе.'],
        ['Монтаж короба (кабель-канала) 40 x 40 мм', 180, 'Единица: м.п. Открытая прокладка в коробе.'],
        ['Монтаж короба (кабель-канала) 60 x 40 мм', 220, 'Единица: м.п. Открытая прокладка в коробе.'],
        ['Монтаж короба (кабель-канала) 100 x 40 мм', 280, 'Единица: м.п. Открытая прокладка в коробе.'],
        ['Монтаж короба (кабель-канала) 100 x 60 мм', 320, 'Единица: м.п. Открытая прокладка в коробе.'],
        ['Установка розетки в коробе (кабель-канале)', 570, 'Единица: шт. Розетка в кабель-канале.'],
        ['Монтаж готовой ретро проводки на изоляторах', 200, 'Единица: м.п. Открытая ретро-проводка.'],
        ['Прокладка кабеля СИП-4 (2x16)', 170, 'Единица: м.п. Прокладка самонесущего кабеля.'],
        ['Прокладка кабеля СИП-4 (4x16)', 190, 'Единица: м.п. Прокладка самонесущего кабеля.'],
        ['Прокладка кабеля в кабель-канале сечением до 4 мм²', 110, 'Единица: м.п. Без учета монтажа кабель-канала.'],
        ['Прокладка кабеля в кабель-канале сечением более 4 мм²', 120, 'Единица: м.п. Без учета монтажа кабель-канала.'],
        ['Прокладка кабеля в штробе сечением до 4 мм²', 120, 'Единица: м.п. Укладка кабеля в подготовленную штробу.'],
        ['Прокладка кабеля в штробе сечением более 4 мм²', 130, 'Единица: м.п. Укладка кабеля в подготовленную штробу.'],
        ['Прокладка кабеля открытым способом сечением до 4 мм²', 120, 'Единица: м.п. Открытая прокладка кабеля.'],
        ['Прокладка кабеля открытым способом сечением от 4 мм²', 130, 'Единица: м.п. Открытая прокладка кабеля.'],
        ['Прокладка кабеля в гофре сечением до 4 мм²', 180, 'Единица: м.п. Включая протяжку.'],
        ['Прокладка кабеля в гофре сечением от 4 мм² до 10 мм²', 210, 'Единица: м.п. Включая протяжку.'],
        ['Подключение силового кабеля', 780, 'Единица: шт. Подключение силовой линии.'],
        ['Монтаж слаботочных проводов', 100, 'Единица: м.п. Телефон, интернет, телевизионный кабель.']
      ]
    },
    {
      category: 'Штробление и подготовка трасс',
      items: [
        ['Штробление в пеноблоке, гипсолите до 20x20', 320, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в кирпиче, дереве до 20x20', 370, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в бетоне до 20x20', 580, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в пеноблоке, гипсолите до 20x40', 370, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в кирпиче, дереве до 20x40', 470, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в бетоне до 20x40', 620, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в пеноблоке, гипсолите до 40x40', 420, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в кирпиче, дереве до 40x40', 520, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в бетоне до 40x40', 750, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в пеноблоке, гипсолите до 100x40', 620, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в кирпиче, дереве до 100x40', 850, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штробление в бетоне до 100x40', 1200, 'Единица: м.п. Подготовка канала под кабель.'],
        ['Штукатурка штроб', 220, 'Единица: м.п. Заделка подготовленных трасс.']
      ]
    },
    {
      category: 'Подрозетники и распределительные коробки',
      items: [
        ['Высверливание углубления под подрозетник в кирпиче', 400, 'Единица: шт. Подготовка посадочного места.'],
        ['Высверливание отверстия под подрозетник в гипсокартоне', 270, 'Единица: шт. Подготовка посадочного места.'],
        ['Высверливание углубления под подрозетник в бетоне', 600, 'Единица: шт. Подготовка посадочного места.'],
        ['Монтаж подрозетника или коробки в готовое отверстие в гипсокартоне', 180, 'Единица: шт. Установка в готовое отверстие.'],
        ['Монтаж подрозетника или коробки на раствор или гипс', 260, 'Единица: шт. Фиксация в готовом углублении.'],
        ['Высверливание углубления под распаечную коробку в кирпиче', 530, 'Единица: шт. Подготовка места под коробку.'],
        ['Высверливание отверстия под распаечную коробку в гипсокартоне', 310, 'Единица: шт. Подготовка места под коробку.'],
        ['Высверливание углубления под распаечную коробку в бетоне', 730, 'Единица: шт. Подготовка места под коробку.'],
        ['Установка наружной распаечной коробки', 430, 'Единица: шт. Наружная распределительная коробка.'],
        ['Подключение проводов в распаечной коробке: скрутка плюс пайка или сварка', 240, 'Единица: шт. Одно соединение.'],
        ['Подключение проводов в распаечной коробке клеммниками WAGO', 95, 'Единица: шт. Одно соединение.'],
        ['Подключение проводов в распаечной коробке опрессовкой медными гильзами', 170, 'Единица: шт. Один провод.'],
        ['Опрессовка изолированной гильзы для СИП до 35 мм', 270, 'Единица: шт. Опрессовка гильзы.'],
        ['Опрессовка изолированной гильзы для СИП от 50 мм', 320, 'Единица: шт. Опрессовка гильзы.'],
        ['Опрессовка изолированного наконечника для СИП до 35 мм', 230, 'Единица: шт. Опрессовка наконечника.']
      ]
    },
    {
      category: 'Розетки и выключатели',
      items: [
        ['Установка механизма розетки в подрозетник', 470, 'Единица: шт. Чистовой монтаж розетки.'],
        ['Установка наружной розетки', 520, 'Единица: шт. Накладная розетка.'],
        ['Установка механизма одноклавишного выключателя в подрозетник', 450, 'Единица: шт. Чистовой монтаж выключателя.'],
        ['Установка механизма двухклавишного выключателя в подрозетник', 470, 'Единица: шт. Чистовой монтаж выключателя.'],
        ['Установка наружного одноклавишного выключателя', 520, 'Единица: шт. Накладной выключатель.'],
        ['Установка наружного двухклавишного выключателя', 550, 'Единица: шт. Накладной выключатель.'],
        ['Установка механизма проходного одноклавишного выключателя в подрозетник', 530, 'Единица: шт. Управление светом из нескольких мест.'],
        ['Установка механизма проходного двухклавишного выключателя в подрозетник', 580, 'Единица: шт. Управление светом из нескольких мест.'],
        ['Установка наружного проходного одноклавишного выключателя', 590, 'Единица: шт. Накладной проходной выключатель.'],
        ['Установка наружного проходного двухклавишного выключателя', 630, 'Единица: шт. Накладной проходной выключатель.'],
        ['Установка компьютерной, телефонной или ТВ розетки', 480, 'Единица: шт. Слаботочная розетка.'],
        ['Установка реостата для теплого пола', 900, 'Единица: шт. Регулятор теплого пола.'],
        ['Установка диммера', 620, 'Единица: шт. Регулятор яркости.']
      ]
    },
    {
      category: 'Освещение',
      items: [
        ['Монтаж крюка под люстру', 520, 'Единица: шт. Крепление под светильник.'],
        ['Монтаж простой люстры на крюк', 1200, 'Единица: шт. Установка и подключение люстры.'],
        ['Монтаж сложной люстры на крюк', 2300, 'Единица: шт. Установка и подключение люстры.'],
        ['Сборка простой люстры', 900, 'Единица: шт. Сборка перед монтажом.'],
        ['Сборка сложной люстры', 1650, 'Единица: шт. Сборка перед монтажом.'],
        ['Монтаж точечных светильников', 550, 'Единица: шт. Установка одной точки света.'],
        ['Монтаж светильника Армстронг', 850, 'Единица: шт. Потолочный светильник.'],
        ['Монтаж настенного светильника Бра', 750, 'Единица: шт. Настенный светильник.'],
        ['Монтаж светодиодной ленты', 370, 'Единица: м.п. Укладка и подключение ленты.'],
        ['Монтаж трансформатора для галогеновых светильников', 550, 'Единица: шт. Установка трансформатора.']
      ]
    },
    {
      category: 'Теплый пол и вентиляция',
      items: [
        ['Монтаж электрического теплого пола', 880, 'Единица: м². Укладка электрического теплого пола.'],
        ['Устройство штробы в стяжке под нагревательный кабель теплого пола', 370, 'Единица: м.п. Подготовка канала в стяжке.'],
        ['Монтаж нагревательного кабеля теплого пола в подготовленную штробу', 130, 'Единица: м.п. Укладка кабеля теплого пола.'],
        ['Монтаж вентилятора вытяжки', 1000, 'Единица: шт. Подключение вытяжного вентилятора.'],
        ['Монтаж накладного канального вентилятора', 1250, 'Единица: шт. Установка канального вентилятора.']
      ]
    },
    {
      category: 'Техника, видеонаблюдение и домофония',
      items: [
        ['Монтаж камеры видеонаблюдения (беспроводной)', 1300, 'Единица: шт. Установка беспроводной камеры.'],
        ['Монтаж аналогового видеорегистратора (DVR)', 2700, 'Единица: шт. Подключение видеорегистратора.'],
        ['Монтаж сетевого IP-видеорегистратора (NVR)', 3700, 'Единица: шт. Подключение IP-видеорегистратора.'],
        ['Установка и подключение электроплиты', 2200, 'Единица: шт. Подключение электроплиты.'],
        ['Установка и подключение варочной панели', 2100, 'Единица: шт. Без вырезания отверстия в столешнице.'],
        ['Установка и подключение духового шкафа', 2200, 'Единица: шт. Подключение духового шкафа.'],
        ['Установка и подключение кухонной вытяжки', 2300, 'Единица: шт. Подключение вытяжки.'],
        ['Установка и подключение встраиваемой стиральной машины', 2300, 'Единица: шт. Подключение встраиваемой техники.'],
        ['Установка и подключение встраиваемой посудомоечной машины', 2200, 'Единица: шт. Подключение встраиваемой техники.'],
        ['Установка звонка', 730, 'Единица: шт. Установка дверного звонка.'],
        ['Установка видеодомофона', 2450, 'Единица: шт. Монтаж видеодомофона.'],
        ['Монтаж камеры видеонаблюдения (аналоговой)', 1800, 'Единица: шт. Установка аналоговой камеры.'],
        ['Монтаж камеры видеонаблюдения (IP)', 2300, 'Единица: шт. Установка IP-камеры.']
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
  let activeAddedServiceId = null;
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
          ${groupServices.length ? groupServices.map(service => {
            const row = estimate.get(service.id);
            const qty = row ? row.qty : 0;
            const highlighted = service.id === activeAddedServiceId;
            return `
              <article class="mobile-service-item${highlighted ? ' is-added' : ''}${qty ? ' has-qty' : ''}">
                <button class="mobile-service-main" type="button" data-add-service="${service.id}">
                  <span>
                    <strong>${service.title}</strong>
                    <small>${service.description}</small>
                  </span>
                  <b>${formatMoney(service.price)}</b>
                </button>
                ${qty ? `
                  <div class="service-card-state">
                    <div class="service-added-status">
                      <strong>Добавлено</strong>
                      <span>Кол-во</span>
                    </div>
                    <div class="service-card-qty" aria-label="Количество услуги">
                      <button type="button" data-qty-minus="${service.id}" aria-label="Уменьшить">-</button>
                      <span>${qty}</span>
                      <button type="button" data-qty-plus="${service.id}" aria-label="Увеличить">+</button>
                    </div>
                  </div>
                ` : ''}
              </article>
            `;
          }).join('') : '<div class="mobile-service-empty">В этом разделе по запросу услуг не найдено.</div>'}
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

    estimateGrid.innerHTML = filtered.map(service => {
      const row = estimate.get(service.id);
      const qty = row ? row.qty : 0;
      const highlighted = service.id === activeAddedServiceId;

      return `
        <article class="estimate-card${highlighted ? ' is-added' : ''}${qty ? ' has-qty' : ''}">
          <div class="estimate-card-top">
            <span class="estimate-category">${service.category}</span>
            <strong class="estimate-price">${formatMoney(service.price)}</strong>
          </div>
          <h3>${service.title}</h3>
          <p>${service.description}</p>
          ${qty ? `
            <div class="service-card-state">
              <div class="service-added-status">
                <strong>Добавлено</strong>
                <span>Кол-во</span>
              </div>
              <div class="service-card-qty" aria-label="Количество услуги">
                <button type="button" data-qty-minus="${service.id}" aria-label="Уменьшить">-</button>
                <span>${qty}</span>
                <button type="button" data-qty-plus="${service.id}" aria-label="Увеличить">+</button>
              </div>
            </div>
          ` : `<button class="estimate-add" type="button" data-add-service="${service.id}">Добавить</button>`}
        </article>
      `;
    }).join('');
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

    activeAddedServiceId = serviceId;
    enteringServiceId = serviceId;
    renderEstimate();
    renderCategories();
    renderServices();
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

    activeAddedServiceId = serviceId;
    renderEstimate();
    renderCategories();
    renderServices();
  }

  function removeService(serviceId) {
    if (!estimate.has(serviceId) || removingServices.has(serviceId)) return;

    const row = estimateList.querySelector(`[data-estimate-id="${serviceId}"]`);
    removingServices.add(serviceId);

    if (row) {
      row.classList.add('estimate-row-leave');
      window.setTimeout(() => {
        estimate.delete(serviceId);
        if (activeAddedServiceId === serviceId) activeAddedServiceId = null;
        removingServices.delete(serviceId);
        renderEstimate();
        renderCategories();
        renderServices();
      }, 300);
      return;
    }

    estimate.delete(serviceId);
    if (activeAddedServiceId === serviceId) activeAddedServiceId = null;
    removingServices.delete(serviceId);
    renderEstimate();
    renderCategories();
    renderServices();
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
      activeAddedServiceId = null;
      renderEstimate();
      renderCategories();
      renderServices();
      return;
    }

    rows.forEach(row => row.classList.add('estimate-row-leave'));
    window.setTimeout(() => {
      estimate.clear();
      removingServices.clear();
      activeAddedServiceId = null;
      renderEstimate();
      renderCategories();
      renderServices();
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
