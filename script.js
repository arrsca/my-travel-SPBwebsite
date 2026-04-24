//КАРУСЕЛЬ ДЛЯ СТРАНИЦЫ МАРШРУТОВ
document.addEventListener('DOMContentLoaded', function() {
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const items = document.querySelectorAll('.carousel-item');
    if (items.length && prevBtn && nextBtn) {
        let current = 0;
        const showItem = (index) => {
            items.forEach((item, i) => {
                if (i === index) item.classList.add('active');
                else item.classList.remove('active');
            });
        };
        prevBtn.addEventListener('click', () => {
            current = (current - 1 + items.length) % items.length;
            showItem(current);
        });
        nextBtn.addEventListener('click', () => {
            current = (current + 1) % items.length;
            showItem(current);
        });
    }

    //КАЛЕНДАРЬ СОБЫТИЙ
    const calendarContainer = document.getElementById('calendar-vertical-container');
    if (calendarContainer) {
        // Данные событий
        const eventsData = {
            '2026-04-25': {
                title: 'Фестиваль цветов «Петербургская весна»',
                desc: 'Парк 300-летия: тысячи тюльпанов, лекции садоводов, ярмарка растений.',
                time: '11:00 – 20:00',
                price: 'бесплатно',
                place: 'Парк 300-летия, м. Крестовский остров',
                img: 'https://cdnstatic.rg.ru/uploads/images/2025/06/12/img_9861jpg_d36_d99.jpg'
            },
            '2026-04-30': {
                title: 'Открытие фонтанов в Петергофе',
                desc: 'Праздничная церемония с оркестром и фейерверком.',
                time: '12:00',
                price: '600 руб.',
                place: 'Петергоф, Нижний парк',
                img: 'https://leningrad-tours.ru/media/uploads/excursion/PressFoto_414267-XLarge_l9v0St0.jpg'
            },
            '2026-05-16': {
                title: 'Ночь музеев 2026',
                desc: 'Более 100 музеев работают до полуночи, специальные экскурсии и квесты.',
                time: '18:00 – 23:59',
                price: '300–500 руб',
                place: 'Центр города, разные площадки',
                img: 'https://ugmk-arena.ru/upload/iblock/ecd/ufk56bcdv746oh738269zswbqnegn45g.webp'
            },
            '2026-05-23': {
                title: 'Книжный салон на Дворцовой',
                desc: 'Книжная ярмарка, встречи с писателями, лекции.',
                time: '10:00 – 21:00',
                price: 'вход свободный',
                place: 'Дворцовая площадь',
                img: 'https://avatars.mds.yandex.net/i?id=36809d2d83646381ff37adc1fc463d54_l-5876357-images-thumbs&n=13'
            },
            '2026-06-20': {
                title: 'Алые паруса – 2026',
                desc: 'Грандиозный праздник выпускников на Неве, фейерверк и шоу бригантины.',
                time: '22:00 – 01:00',
                price: 'бесплатно',
                place: 'Дворцовая набережная',
                img: 'https://img.gazeta.ru/files3/542/21291542/upload-TASS_82061747-pic_32ratio_900x600-900x600-58261.jpg'
            },
            '2026-06-27': {
                title: 'День молодёжи в парке 300-летия',
                desc: 'Концерты, спортивные соревнования, фуд-корт.',
                time: '12:00 – 22:00',
                price: 'бесплатно',
                place: 'Парк 300-летия',
                img: 'https://avatars.dzeninfra.ru/get-zen_brief/6484151/pub_62d6cf076a8de461fa6fb74f_62d6e37087bd7074e57e1670/scale_1200'
            }
        };

        const months = [
            { name: 'Апрель 2026', year: 2026, month: 3 },
            { name: 'Май 2026', year: 2026, month: 4 },
            { name: 'Июнь 2026', year: 2026, month: 5 }
        ];

        months.forEach((monthData, idx) => {
            const { year, month, name } = monthData;
            const firstDay = new Date(year, month, 1);
            let startWeekday = firstDay.getDay();
            let startOffset = startWeekday === 0 ? 6 : startWeekday - 1;
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            let daysHtml = '';
            for (let i = 0; i < startOffset; i++) daysHtml += '<div></div>';
            for (let d = 1; d <= daysInMonth; d++) {
                const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
                const hasEvent = eventsData[dateStr];
                const eventClass = hasEvent ? 'event-day' : '';
                daysHtml += `<div class="${eventClass}" data-date="${dateStr}">${d}</div>`;
            }

            const monthRow = document.createElement('div');
            monthRow.className = 'month-row';
            monthRow.innerHTML = `
                <div class="month-calendar">
                    <h3>${name}</h3>
                    <div class="calendar-weekdays">
                        <span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span>
                    </div>
                    <div class="calendar-days">
                        ${daysHtml}
                    </div>
                </div>
                <div class="month-details" id="details-${idx}">
                    <div class="event-placeholder">Нажмите на дату, отмеченную красным</div>
                </div>
            `;
            calendarContainer.appendChild(monthRow);

            const dayDivs = monthRow.querySelectorAll('.calendar-days div[data-date]');
            dayDivs.forEach(dayDiv => {
                dayDiv.addEventListener('click', () => {
                    const date = dayDiv.dataset.date;
                    const eventInfo = eventsData[date];
                    const detailsDiv = monthRow.querySelector('.month-details');
                    if (eventInfo) {
                        detailsDiv.innerHTML = `
                            <div class="event-card-detail">
                                <img src="${eventInfo.img}" alt="${eventInfo.title}">
                                <h4>${eventInfo.title}</h4>
                                <p><strong>Дата:</strong> ${date}</p>
                                <p><strong>Время:</strong> ${eventInfo.time}</p>
                                <p><strong>Цена:</strong> ${eventInfo.price}</p>
                                <p><strong>Место:</strong> ${eventInfo.place}</p>
                                <p>${eventInfo.desc}</p>
                            </div>
                        `;
                    } else {
                        detailsDiv.innerHTML = `<div class="event-placeholder">В этот день событий не запланировано.</div>`;
                    }
                });
            });
        });
    }

    //ВАЛИДАЦИЯ ФОРМЫ ОБРАТНОЙ СВЯЗИ
    const contactForm = document.querySelector('.rounded-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Удаляем старые сообщения об ошибках
            const existingErrors = contactForm.querySelectorAll('.error-message');
            existingErrors.forEach(err => err.remove());

            let isValid = true;

            // Поля
            const nameInput = contactForm.querySelector('input[name="name"]');
            const emailInput = contactForm.querySelector('input[name="email"]');
            const phoneInput = contactForm.querySelector('input[name="phone"]');
            const messageInput = contactForm.querySelector('textarea[name="message"]');

            // Валидация имени
            if (!nameInput || nameInput.value.trim() === '') {
                showError(nameInput, 'Пожалуйста, введите ваше имя');
                isValid = false;
            }

            // Валидация email
            const email = emailInput ? emailInput.value.trim() : '';
            const emailPattern = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
            if (!email) {
                showError(emailInput, 'Введите email');
                isValid = false;
            } else if (!emailPattern.test(email)) {
                showError(emailInput, 'Введите корректный email (например, name@domain.ru)');
                isValid = false;
            }

            // Валидация телефона (если заполнен)
            const phone = phoneInput ? phoneInput.value.trim() : '';
            if (phone !== '') {
                const phonePattern = /^[\+\(]?[0-9\s\-\(\)]{10,}$/;
                if (!phonePattern.test(phone)) {
                    showError(phoneInput, 'Введите корректный номер телефона (цифры, +, -, скобки)');
                    isValid = false;
                }
            }

            // Валидация сообщения
            if (!messageInput || messageInput.value.trim() === '') {
                showError(messageInput, 'Напишите ваше сообщение');
                isValid = false;
            }

            if (!isValid) {
                event.preventDefault(); // блокируем отправку формы
            }
        });

        function showError(inputElement, message) {
            if (!inputElement) return;
            const errorSpan = document.createElement('span');
            errorSpan.className = 'error-message';
            errorSpan.style.color = '#dc2626';
            errorSpan.style.fontSize = '0.8rem';
            errorSpan.style.marginTop = '5px';
            errorSpan.style.display = 'block';
            errorSpan.textContent = message;
            inputElement.parentNode.appendChild(errorSpan);
            inputElement.style.borderColor = '#dc2626';
            // Возвращаем нормальную рамку при вводе
            inputElement.addEventListener('input', function() {
                inputElement.style.borderColor = '';
                const err = inputElement.parentNode.querySelector('.error-message');
                if (err) err.remove();
            }, { once: true });
        }
    }
});