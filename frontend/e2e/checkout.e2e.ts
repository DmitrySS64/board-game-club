import { expect, test } from '@playwright/test'

test('Покупатель восстанавливает игру, входит при оформлении и меняет город самовывоза', async ({
  page,
}) => {
  const main = page.getByRole('main')
  const checkout = main.getByRole('link', { name: 'Перейти к оформлению' })
  const place = main.getByRole('button', { name: 'Оформить заказ' })
  const email = main.getByLabel('Электронная почта')
  const tomsk = main.getByRole('radio', { name: /Ленина, 42/ })
  const sbp = main.getByRole('radio', { name: 'СБП' })
  const orders: unknown[] = []
  page.on('request', (request) => {
    if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/orders') {
      orders.push(request.postDataJSON())
    }
  })

  await test.step('Отмена удаления возвращает количество и итог даже после перезагрузки', async () => {
    await page.goto('/games/machi-koro')
    await main.getByRole('button', { name: 'В корзину', exact: true }).click()
    await main.getByRole('link', { name: 'В корзине · 1' }).click()
    await main.getByRole('button', { name: /Увеличить количество/ }).click()
    await main.getByRole('button', { name: /Убрать из корзины/ }).click()
    await expect(main.getByText('В корзине пока пусто')).toBeVisible()
    await main.getByRole('button', { name: 'Вернуть', exact: true }).click()
    await expect(checkout).toBeVisible()
    await page.reload()
    await expect(main.getByRole('heading', { name: /Товары · 2 шт/ })).toBeVisible()
    await expect(main).toContainText(/2\s?980\s?₽/)
    await checkout.click()
  })

  await test.step('Ошибка почты блокирует отправку и сохраняет черновик', async () => {
    await expect(place).toBeDisabled()
    await main.getByLabel('Имя', { exact: true }).fill('Гость')
    await email.fill('неверная-почта')
    await tomsk.check()
    await sbp.check()
    await place.click()
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(main.getByText(/Введите адрес в формате/)).toBeVisible()
    expect(orders).toHaveLength(0)
    await main.getByRole('link', { name: 'В корзину', exact: true }).click()
    await checkout.click()
    await expect(email).toHaveValue('неверная-почта')
    await expect(tomsk).toBeChecked()
    await expect(sbp).toBeChecked()
  })

  await test.step('После входа возвращаются заказ и выбранный магазин, а контакты берутся из профиля', async () => {
    await main.getByRole('link', { name: 'Войти и заполнить автоматически' }).click()
    await expect(main.getByRole('heading', { name: 'Вход в аккаунт' })).toBeVisible()
    await email.fill('ivan@example.com')
    await main.getByLabel('Пароль', { exact: true }).fill('demo1234')
    await main.getByRole('button', { name: 'Войти', exact: true }).click()
    await expect(page).toHaveURL(/\/checkout$/)
    await expect(main.getByLabel('Имя', { exact: true })).toHaveValue('Иван')
    await expect(main.getByLabel(/Телефон/)).toHaveValue('+7 900 000-00-00')
    await expect(email).toHaveValue('ivan@example.com')
    await expect(tomsk).toBeChecked()
    await expect(main.getByRole('radio', { name: /Красноармейская/ })).toBeVisible()
  })

  await test.step('Новый город сбрасывает только адрес', async () => {
    await main.getByRole('combobox', { name: 'Город' }).selectOption({ label: 'Новосибирск' })
    await expect(tomsk).toHaveCount(0)
    await expect(main.getByRole('radio', { name: /Красноармейская/ })).toHaveCount(0)
    await expect(place).toBeDisabled()
    await expect(sbp).toBeChecked()
    await expect(email).toHaveValue('ivan@example.com')
    await main.getByRole('radio', { name: /Советская, 18/ }).check()
    await expect(place).toBeEnabled()
  })

  await test.step('Один заказ сохраняется на сервере и очищает корзину', async () => {
    await place.click()
    await expect(main.getByRole('heading', { name: /Заказ № \d+ оформлен/ })).toBeVisible()
    expect(orders).toHaveLength(1)
    expect(orders[0]).toMatchObject({
      requestId: expect.any(String),
      customer: { name: 'Иван', email: 'ivan@example.com', phone: '+7 900 000-00-00' },
      city: 'Новосибирск',
      storeId: 'nsk-1',
      paymentMethod: 'sbp',
      items: [{ productId: 'machi-koro', quantity: 2 }],
    })
    await expect(main.getByText('Новосибирск, ул. Советская, 18')).toBeVisible()
    await expect(main.getByText('СБП', { exact: true })).toBeVisible()
    await expect(main).toContainText(/2\s?980\s?₽/)
    await page.goto('/cart')
    await expect(main.getByText('В корзине пока пусто')).toBeVisible()
  })
})
