export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            leads_proyectos: {
                Row: {
                    id: string
                    created_at: string
                    full_name: string
                    rubric: string
                    m2_estimated: number | null
                    email: string
                    phone: string | null
                    status: 'new' | 'contacted' | 'qualified' | 'rejected'
                    notes: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    full_name: string
                    rubric: string
                    m2_estimated?: number | null
                    email: string
                    phone?: string | null
                    status?: 'new' | 'contacted' | 'qualified' | 'rejected'
                    notes?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    full_name?: string
                    rubric?: string
                    m2_estimated?: number | null
                    email?: string
                    phone?: string | null
                    status?: 'new' | 'contacted' | 'qualified' | 'rejected'
                    notes?: string | null
                }
            }
            portfolio_historico: {
                Row: {
                    id: string
                    title: string
                    client: string
                    location: string
                    year: number
                    description: string
                    category: 'Industrial' | 'Salud' | 'Domiciliario' | 'Especialidades'
                    images: string[]
                    is_featured: boolean
                }
                Insert: {
                    id?: string
                    title: string
                    client: string
                    location: string
                    year: number
                    description: string
                    category: 'Industrial' | 'Salud' | 'Domiciliario' | 'Especialidades'
                    images?: string[]
                    is_featured?: boolean
                }
                Update: {
                    id?: string
                    title?: string
                    client?: string
                    location?: string
                    year?: number
                    description?: string
                    category?: 'Industrial' | 'Salud' | 'Domiciliario' | 'Especialidades'
                    images?: string[]
                    is_featured?: boolean
                }
            }
            active_projects: {
                Row: {
                    id: string
                    created_at: string
                    client_email: string
                    project_name: string
                    status: 'active' | 'completed' | 'paused'
                }
                Insert: {
                    id?: string
                    created_at?: string
                    client_email: string
                    project_name: string
                    status?: 'active' | 'completed' | 'paused'
                }
                Update: {
                    id?: string
                    created_at?: string
                    client_email?: string
                    project_name?: string
                    status?: 'active' | 'completed' | 'paused'
                }
            }
            manifold_updates: {
                Row: {
                    id: string
                    created_at: string
                    project_id: string
                    stage_name: string
                    progress_percentage: number
                    supervisor_notes: string | null
                    photos: string[]
                    approved_by_client_at: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    project_id: string
                    stage_name: string
                    progress_percentage: number
                    supervisor_notes?: string | null
                    photos?: string[]
                    approved_by_client_at?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    project_id?: string
                    stage_name?: string
                    progress_percentage?: number
                    supervisor_notes?: string | null
                    photos?: string[]
                    approved_by_client_at?: string | null
                }
            }
        }
    }
}
