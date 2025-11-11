import { defineStore } from 'pinia'
import type { User, UserFormData } from '~/src/shared/types'

const STORAGE_KEY = 'crud-nuxt-users'

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}-${Math.random().toString(36).substring(2, 11)}`
}

const initialUsers: User[] = [
  {
    id: '1',
    fullName: 'Иванов Иван Иванович',
    dateOfBirth: '1990-05-15',
    email: 'ivanov@example.com',
    phone: '+7-999-123-45-67',
  },
  {
    id: '2',
    fullName: 'Петрова Анна Сергеевна',
    dateOfBirth: '1985-12-03',
    email: 'petrova@example.com',
    phone: '+7-999-234-56-78',
  },
  {
    id: '3',
    fullName: 'Сидоров Алексей Петрович',
    dateOfBirth: '1995-07-22',
    email: 'sidorov@example.com',
    phone: '+7-999-345-67-89',
  },
]

function loadUsers(): User[] {
  if (process.client) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : [...initialUsers]
    } catch (error) {
      console.error('Failed to load users from localStorage:', error)
      return [...initialUsers]
    }
  }
  return [...initialUsers]
}

function saveUsers(users: User[]): void {
  if (process.client) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
    } catch (error) {
      console.error('Failed to save users to localStorage:', error)
    }
  }
}

export const useUserStore = defineStore('user', {
  state: () => ({
    users: loadUsers() as User[],
  }),

  getters: {
    getUserById:
      state =>
      (id: string): User | undefined => {
        return state.users.find(user => user.id === id)
      },

    getAllUsers: state => (): User[] => {
      return state.users
    },
  },

  actions: {
    createUser(userData: UserFormData): User {
      const existingUser = this.users.find(u => u.email === userData.email)
      if (existingUser) {
        throw new Error('Пользователь с таким email уже существует')
      }

      const newUser: User = {
        id: generateId(),
        ...userData,
      }
      this.users.push(newUser)
      saveUsers(this.users)
      return newUser
    },

    updateUser(id: string, userData: Partial<UserFormData>): boolean {
      const index = this.users.findIndex(user => user.id === id)
      if (index === -1) return false

      if (userData.email) {
        const existingUser = this.users.find(u => u.email === userData.email && u.id !== id)
        if (existingUser) {
          throw new Error('Пользователь с таким email уже существует')
        }
      }

      this.users[index] = {
        ...this.users[index],
        ...userData,
      }
      saveUsers(this.users)
      return true
    },

    deleteUser(id: string): boolean {
      const index = this.users.findIndex(user => user.id === id)
      if (index !== -1) {
        this.users.splice(index, 1)
        saveUsers(this.users)
        return true
      }
      return false
    },
  },
})
