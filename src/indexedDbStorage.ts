import { openDB } from 'idb'
import type { ProjectData } from './types'

const dbPromise = openDB('codeatlas', 1, {
  upgrade(db) {
    db.createObjectStore('projects')
  },
})

export async function loadProject(): Promise<ProjectData | undefined> {
  return (await dbPromise).get('projects', 'current')
}

export async function saveProject(project: ProjectData) {
  await (await dbPromise).put('projects', project, 'current')
}
