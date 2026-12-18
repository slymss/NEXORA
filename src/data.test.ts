import { describe, expect, it } from 'vitest'
import { deleteProject, filterTasks, loadData, moveTask, overallProgress, projectProgress, removeTask, saveData, seedData, STORAGE_KEY, upsertTask } from './data'

describe('data logic', () => {
  it('creates, edits, moves and deletes a task', () => {
    const data = seedData(); const task = { ...data.tasks[0], id: 'new', title: 'Новая задача', status: 'todo' as const }
    const created = upsertTask(data.tasks, task)
    expect(created.some(t => t.id === 'new')).toBe(true)
    const edited = upsertTask(created, { ...task, title: 'Изменено' })
    const moved = moveTask(edited, 'new', 'doing')
    expect(moved.find(t => t.id === 'new')).toMatchObject({ title: 'Изменено', status: 'doing' })
    expect(removeTask(moved, 'new')).toHaveLength(data.tasks.length)
  })
  it('filters by query, project and priority', () => {
    const data = seedData()
    expect(filterTasks(data.tasks, 'структуру', 'p1', 'high').map(t => t.id)).toEqual(['t1'])
    expect(filterTasks(data.tasks, 'СТРУКТУРУ', '', '').map(t => t.id)).toEqual(['t1'])
    expect(filterTasks(data.tasks, 'missing', '', '')).toEqual([])
  })
  it('calculates real progress and cascades project deletion', () => {
    const data = seedData()
    expect(overallProgress(data.tasks)).toBe(17)
    expect(projectProgress(data.tasks, 'p3')).toBe(50)
    const result = deleteProject(data, 'p3')
    expect(result.projects.some(p => p.id === 'p3')).toBe(false)
    expect(result.tasks.some(t => t.projectId === 'p3')).toBe(false)
  })
  it('saves and restores data, and recovers from malformed storage', () => {
    const entries = new Map<string, string>()
    const storage = { getItem: (key: string) => entries.get(key) ?? null, setItem: (key: string, value: string) => { entries.set(key, value) } }
    const data = seedData()
    expect(saveData(data, storage)).toBe(true)
    expect(loadData(storage)).toEqual(data)
    entries.set(STORAGE_KEY, '{broken')
    expect(loadData(storage).projects).toHaveLength(3)
  })
  it('moves a task directly between columns and persists the new status', () => {
    const entries = new Map<string, string>()
    const storage = { getItem: (key: string) => entries.get(key) ?? null, setItem: (key: string, value: string) => { entries.set(key, value) } }
    const data = seedData()
    const taskId = data.tasks.find(task => task.status === 'todo')!.id
    const moved = { ...data, tasks: moveTask(data.tasks, taskId, 'done') }
    expect(moved.tasks.find(task => task.id === taskId)?.status).toBe('done')
    expect(saveData(moved, storage)).toBe(true)
    expect(loadData(storage).tasks.find(task => task.id === taskId)?.status).toBe('done')
    expect(moveTask(moved.tasks, taskId, 'doing').find(task => task.id === taskId)?.status).toBe('doing')
  })
})
