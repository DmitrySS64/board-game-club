import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'

const asset = (name: string) =>
  fileURLToPath(new URL('../../backend/public/assets/' + name, import.meta.url))

test('Администратор управляет видимостью игры и подтверждает удаление', async ({ page }) => {
  const name = 'Мачи Коро'
  const photo = asset('machi-koro.jpg')
  const rules = asset('machi-koro.pdf')
  const password = page.getByLabel('Пароль')
  const login = page.getByRole('button', { name: 'Войти' })

  await page.goto('/admin/products')
  await expect(page.getByRole('heading', { name: 'Вход администратора' })).toBeVisible()
  await password.fill('wrong-password')
  await login.click()
  await expect(page.getByRole('alert')).toContainText('Неверный пароль')
  await expect(page.getByRole('link', { name: 'Добавить игру' })).toHaveCount(0)

  await password.fill(process.env.ADMIN_PASSWORD || 'admin1234')
  await login.click()
  await expect(page).toHaveURL(/\/admin\/products$/)
  await page.getByRole('link', { name: 'Добавить игру' }).click()
  await page.getByLabel('Название', { exact: true }).fill(name)
  await page.getByRole('combobox', { name: 'Категория' }).selectOption({ label: 'Семейные' })
  await page.getByLabel('Цена, ₽').fill('1490')
  await page.getByLabel('Производитель').fill('Hobby World')
  await page.getByLabel('Игроков от').fill('2')
  await page.getByLabel('Игроков до').fill('5')
  await page.getByLabel('Минут от').fill('30')
  await page.getByLabel('Минут до').fill('45')
  await page.getByLabel('Возраст от').fill('7')
  await page.getByLabel('Описание').fill('Стройте город и первыми откройте все достопримечательности.')
  await page.getByLabel('Добавить фотографии').setInputFiles(photo)
  await page.getByLabel('Прикрепить файлы').setInputFiles(rules)
  await page.getByLabel('Название файла 1').fill('Правила игры')

  const creation = page.waitForResponse(
    (response) =>
      response.url().endsWith('/api/admin/products') && response.request().method() === 'POST',
  )
  await page.getByRole('button', { name: 'Сохранить товар' }).click()
  const created = await creation
  expect(created.status()).toBe(201)
  const { id } = await created.json()
  expect(id).not.toBe('machi-koro')
  const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: id, exact: true }) })
  await expect(row).toContainText(name)
  await expect(row).toContainText('Скрыт')
  const publicUrl = '/api/products/' + id
  expect((await page.request.get(publicUrl)).status()).toBe(404)

  await row.getByRole('button', { name: 'Показать' }).click()
  await expect(row).toContainText('Опубликован')
  const published = await page.request.get(publicUrl)
  expect(published.status()).toBe(200)
  const product = await published.json()
  expect(product.name).toBe(name)
  expect(product.attachments[0].title).toBe('Правила игры')
  for (const [url, original] of [
    [product.imageUrl, photo],
    [product.attachments[0].url, rules],
  ]) {
    expect(url).toMatch(/^\/assets\/uploads\//)
    const file = await page.request.get(url)
    expect(file.ok()).toBe(true)
    expect((await file.body()).equals(await readFile(original))).toBe(true)
  }

  await row.getByRole('button', { name: 'Скрыть' }).click()
  await expect(row).toContainText('Скрыт')
  expect((await page.request.get(publicUrl)).status()).toBe(404)

  const remove = row.getByRole('button', { name: 'Удалить', exact: true })
  const dialog = page.getByRole('dialog', { name: 'Удалить игру?' })
  await remove.click()
  await expect(dialog).toContainText(name)
  await dialog.getByRole('button', { name: 'Отмена' }).click()
  await expect(dialog).toBeHidden()
  await expect(row).toBeVisible()

  await remove.click()
  await expect(dialog).toContainText(name)
  const deletion = page.waitForResponse(
    (response) =>
      response.url().endsWith('/api/admin/products/' + id) && response.request().method() === 'DELETE',
  )
  await dialog.getByRole('button', { name: 'Удалить игру' }).click()
  expect((await deletion).status()).toBe(204)
  await expect(dialog).toBeHidden()
  await expect(row).toHaveCount(0)
  expect((await page.request.get('/api/products/machi-koro')).status()).toBe(200)
  await page.getByRole('button', { name: 'Выйти' }).click()
  await expect(page.getByRole('heading', { name: 'Вход администратора' })).toBeVisible()
})
