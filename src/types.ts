export type Status = 'todo' | 'doing' | 'done'
export type Priority = 'low' | 'medium' | 'high'
export type Project = { id: string; name: string; description: string; createdAt: string }
export type Task = { id: string; title: string; description: string; projectId: string; dueDate: string; priority: Priority; status: Status; createdAt: string }
export type Data = { projects: Project[]; tasks: Task[] }
