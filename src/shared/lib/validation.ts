export type ValidationRule = (value: string) => true | string

export const validationRules = {
  required: (fieldName: string): ValidationRule => {
    return (value: string) => !!value || `${fieldName} обязательно для заполнения`
  },

  minLength: (min: number): ValidationRule => {
    return (value: string) =>
      (value && value.length >= min) || `Минимальная длина ${min} символов`
  },

  email: (): ValidationRule => {
    return (value: string) => {
      const pattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
      return pattern.test(value) || 'Введите корректный email'
    }
  },

  phone: (): ValidationRule => {
    return (value: string) => {
      const pattern = /^\+7-\d{3}-\d{3}-\d{2}-\d{2}$/
      const digitCount = value.replace(/\D/g, '').length
      return (pattern.test(value) && digitCount === 11) || 'Формат телефона: +7-XXX-XXX-XX-XX'
    }
  },

  dateOfBirth: (): ValidationRule => {
    return (value: string) => {
      if (!value) return 'Дата рождения обязательна'

      const date = new Date(value)

      // Check for invalid date
      if (isNaN(date.getTime())) {
        return 'Некорректная дата'
      }

      const today = new Date()

      // Check for future date
      if (date > today) {
        return 'Дата рождения не может быть в будущем'
      }

      const age = today.getFullYear() - date.getFullYear()
      const monthDiff = today.getMonth() - date.getMonth()

      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) {
        return age - 1 >= 18 || 'Возраст должен быть не менее 18 лет'
      }

      return age >= 18 || 'Возраст должен быть не менее 18 лет'
    }
  },
}

export const userValidationRules = {
  fullName: [validationRules.required('ФИО'), validationRules.minLength(3)],
  dateOfBirth: [validationRules.required('Дата рождения'), validationRules.dateOfBirth()],
  email: [validationRules.required('Email'), validationRules.email()],
  phone: [validationRules.required('Телефон'), validationRules.phone()],
}
