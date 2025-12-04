export type ModuleKey =
  | 'recruitment'
  | 'payroll'
  | 'training'
  | 'shift_schedule_and_vacation'
  | 'evaluation'
  | 'communication'
  | 'gerencial'            // 👈 TEM que ter isso aqui
  | 'health_and_safety'
  | 'benefits'
  | 'relatorios'
  | 'infrastructure'
  | 'security'
  | 'development'
  | 'database'
  | 'table_load'

export type UserRegistration = {
  id: number
  username: string
  password: string
  is_authorized: boolean
  type_user?: string
  name?: string
  // Flags ou valores para liberar módulos; qualquer valor truthy libera.
  recruitment?: string | boolean
  payroll?: string | boolean
  training?: string | boolean
  shift_schedule_and_vacation?: string | boolean
  evaluation?: string | boolean
  communication?: string | boolean
  health_and_safety?: string | boolean
  benefits?: string | boolean
  development?: string | boolean
  infrastructure?: string | boolean
  security?: string | boolean
  database?: string | boolean
  table_load?: string | boolean
  relatorios?: string | boolean
  gerencial?: string | boolean
}
