const formHtml = `
  <form>
    <div class="mb-3">
      <label for="where" class="form-label">Откуда-Куда</label>
      <input autocomplete="off" type="text" class="form-control" id="where" placeholder="Введите город">
      <p id="where-notification"></p>
    </div>
    <div class="mb-3">
      <label for="when" class="form-label">Когда</label>
      <input autocomplete="off" type="text" class="form-control" id="when" placeholder="Введите число и месяц">
      <p id="when-notification"></p>
    </div>
    <button type="submit" class="btn btn-primary" id="submit-btn">Найти билеты</button>
  </form>
`;

const isValidWhere = (value) => /^[^\s-]+-[^\s-]+$/.test(value);
const isValidWhen = (value) => /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])$/.test(value);

const setNotificationState = (element, isValid, validText, invalidText) => {
  element.textContent = isValid ? validText : invalidText;
  element.classList.remove('text-success', 'text-danger');
  element.classList.add(isValid ? 'text-success' : 'text-danger');
};

const updateButtonState = (button, whereValue, whenValue) => {
  const valid = isValidWhere(whereValue) && isValidWhen(whenValue);

  button.classList.remove('btn-primary', 'btn-danger', 'bg-success');

  if (valid) {
    button.classList.add('bg-success');
  } else {
    button.classList.add('btn-danger');
  }
};

export default () => {
  const container = document.querySelector('.container');
  const title = container.querySelector('h2');

  title.insertAdjacentHTML('afterend', formHtml);

  const form = container.querySelector('form');
  const whereInput = form.querySelector('#where');
  const whenInput = form.querySelector('#when');
  const whereNotification = form.querySelector('#where-notification');
  const whenNotification = form.querySelector('#when-notification');
  const submitButton = form.querySelector('#submit-btn');

  const validateWhere = () => {
    const valid = isValidWhere(whereInput.value);
    setNotificationState(
      whereNotification,
      valid,
      'Маршрут заполнен верно',
      'Введите маршрут в формате Москва-Питер',
    );
    return valid;
  };

  const validateWhen = () => {
    const valid = isValidWhen(whenInput.value);
    setNotificationState(
      whenNotification,
      valid,
      'Дата заполнена верно',
      'Введите дату в формате 12.09',
    );
    return valid;
  };

  const syncState = () => {
    validateWhere();
    validateWhen();
    updateButtonState(submitButton, whereInput.value, whenInput.value);
  };

  whereInput.addEventListener('input', syncState);
  whenInput.addEventListener('input', syncState);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      where: whereInput.value,
      when: whenInput.value,
    };

    const response = await fetch('/tickets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      document.body.classList.add('bg-success');
    }
  });

  syncState();
};
