import { acceptedTypes, maxFileSizeMb, maxFilesPerKind } from '../const/fileLimits'

export function checkFiles(files: File[], kind: keyof typeof acceptedTypes, count: number) {
  if (count + files.length > maxFilesPerKind)
    return `Можно прикрепить до ${maxFilesPerKind} файлов каждого вида.`
  for (const file of files) {
    if (!acceptedTypes[kind].includes(file.type)) return `Неподходящий формат файла «${file.name}».`
    if (file.size === 0) return `Файл «${file.name}» пуст.`
    if (file.size > maxFileSizeMb * 1024 * 1024) return `Файл «${file.name}» больше ${maxFileSizeMb} МБ.`
  }
}
