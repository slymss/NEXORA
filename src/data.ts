import type { Data, Project, Task, Status } from './types'

export const STORAGE_KEY = 'nexora:v1'
const iso = () => new Date().toISOString()
const day = (offset: number) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toISOString().slice(0, 10) }
export const seedData = (): Data => ({
  projects: [
    { id: 'p1', name: 'Обновление сайта', description: 'Новый опыт для клиентов и редакторов', createdAt: iso() },
    { id: 'p2', name: 'Мобильный кабинет', description: 'Планирование и запуск первой версии', createdAt: iso() },
    { id: 'p3', name: 'База знаний', description: 'Единое место для процессов команды', createdAt: iso() },
  ],
  tasks: [
    { id: 't1', title: 'Собрать структуру страниц', description: 'Определить основные разделы и пути пользователя.', projectId: 'p1', dueDate: day(2), priority: 'high', status: 'doing', createdAt: iso() },
    { id: 't2', title: 'Подготовить контент главной', description: 'Тексты для первого экрана и ключевых разделов.', projectId: 'p1', dueDate: day(5), priority: 'medium', status: 'todo', createdAt: iso() },
    { id: 't3', title: 'Согласовать карту сценариев', description: 'Проверить основные действия в мобильном кабинете.', projectId: 'p2', dueDate: day(1), priority: 'high', status: 'todo', createdAt: iso() },
    { id: 't4', title: 'Создать прототип навигации', description: 'Проверить доступ к частым действиям.', projectId: 'p2', dueDate: day(7), priority: 'medium', status: 'doing', createdAt: iso() },
    { id: 't5', title: 'Собрать текущие инструкции', description: 'Перенести материалы команды в один список.', projectId: 'p3', dueDate: day(-1), priority: 'low', status: 'done', createdAt: iso() },
    { id: 't6', title: 'Настроить разделы базы', description: 'Разделить статьи по рабочим процессам.', projectId: 'p3', dueDate: day(9), priority: 'low', status: 'todo', createdAt: iso() },
  ],
})

const valid = (value: unknown): value is Data => {
  if (!value || typeof value !== 'object') return false
  const data = value as Data
  return Array.isArray(data.projects) && Array.isArray(data.tasks) &&
    data.projects.every((p: Project) => typeof p.id === 'string' && typeof p.name === 'string' && typeof p.description === 'string') &&
    data.tasks.every((t: Task) => typeof t.id === 'string' && typeof t.title === 'string' && typeof t.projectId === 'string' && ['todo', 'doing', 'done'].includes(t.status) && ['low', 'medium', 'high'].includes(t.priority))
}
export function loadData(storage: Pick<Storage, 'getItem'> = localStorage): Data {
  try { const raw = storage.getItem(STORAGE_KEY); if (raw) { const parsed: unknown = JSON.parse(raw); if (valid(parsed)) return parsed } } catch { /* use demo data */ }
  return seedData()
}
export function saveData(data: Data, storage: Pick<Storage, 'setItem'> = localStorage): boolean {
  try { storage.setItem(STORAGE_KEY, JSON.stringify(data)); return true } catch { return false }
}
export const projectProgress = (tasks: Task[], id: string) => { const subset = tasks.filter(t => t.projectId === id); return subset.length ? Math.round(subset.filter(t => t.status === 'done').length / subset.length * 100) : 0 }
export const overallProgress = (tasks: Task[]) => tasks.length ? Math.round(tasks.filter(t => t.status === 'done').length / tasks.length * 100) : 0
export const filterTasks = (tasks: Task[], query: string, projectId: string, priority: string) => {
  const search = query.trim().toLocaleLowerCase()
  return tasks.filter(task =>
    (!projectId || task.projectId === projectId) &&
    (!priority || task.priority === priority) &&
    (!search || `${task.title} ${task.description}`.toLocaleLowerCase().includes(search)))
}
export const moveTask = (tasks: Task[], id: string, status: Status) => tasks.map(t => t.id === id ? { ...t, status } : t)
export const upsertTask = (tasks: Task[], task: Task) => tasks.some(t => t.id === task.id) ? tasks.map(t => t.id === task.id ? task : t) : [task, ...tasks]
export const removeTask = (tasks: Task[], id: string) => tasks.filter(t => t.id !== id)
export const deleteProject = (data: Data, id: string): Data => ({ projects: data.projects.filter(p => p.id !== id), tasks: data.tasks.filter(t => t.projectId !== id) })
