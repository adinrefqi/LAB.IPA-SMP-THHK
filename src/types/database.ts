export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Role = 'siswa' | 'guru' | 'laboran' | 'admin'

export type ClassLevel = 7 | 8 | 9

export type Semester = 1 | 2

export type ItemCondition = 'good' | 'damaged' | 'maintenance' | 'disposed'

export type CategoryType = 'equipment' | 'chemical' | 'consumable'

export type SessionStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled'

export type ReportStatus = 'draft' | 'submitted' | 'reviewed' | 'revision_requested' | 'graded'

export type Difficulty = 'easy' | 'medium' | 'hard'

export type TransactionType = 'in' | 'out' | 'adjustment' | 'disposal'

export type NotificationType = 'info' | 'warning' | 'success' | 'error' | 'reminder'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          role: Role
          class_id: string | null
          avatar_url: string | null
          phone: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          role: Role
          class_id?: string | null
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          role?: Role
          class_id?: string | null
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      classes: {
        Row: {
          id: string
          name: string
          level: ClassLevel
          academic_year: string
          homeroom_teacher_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          level: ClassLevel
          academic_year: string
          homeroom_teacher_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          level?: ClassLevel
          academic_year?: string
          homeroom_teacher_id?: string | null
          created_at?: string
        }
      }
      inventory_categories: {
        Row: {
          id: string
          name: string
          type: CategoryType
          description: string | null
          icon: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          type: CategoryType
          description?: string | null
          icon?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          type?: CategoryType
          description?: string | null
          icon?: string | null
          created_at?: string
        }
      }
      inventory_items: {
        Row: {
          id: string
          name: string
          category_id: string | null
          quantity: number
          unit: string
          location: string | null
          qr_code: string | null
          barcode: string | null
          condition: ItemCondition
          min_stock: number
          supplier: string | null
          image_url: string | null
          notes: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          category_id?: string | null
          quantity?: number
          unit: string
          location?: string | null
          qr_code?: string | null
          barcode?: string | null
          condition?: ItemCondition
          min_stock?: number
          supplier?: string | null
          image_url?: string | null
          notes?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          category_id?: string | null
          quantity?: number
          unit?: string
          location?: string | null
          qr_code?: string | null
          barcode?: string | null
          condition?: ItemCondition
          min_stock?: number
          supplier?: string | null
          image_url?: string | null
          notes?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      chemicals: {
        Row: {
          id: string
          inventory_item_id: string
          cas_number: string | null
          formula: string | null
          hazard_class: string[] | null
          msds_url: string | null
          storage_requirements: string | null
          handling_instructions: string | null
          disposal_instructions: string | null
          expiration_date: string | null
          is_controlled: boolean
          created_at: string
        }
        Insert: {
          id?: string
          inventory_item_id: string
          cas_number?: string | null
          formula?: string | null
          hazard_class?: string[] | null
          msds_url?: string | null
          storage_requirements?: string | null
          handling_instructions?: string | null
          disposal_instructions?: string | null
          expiration_date?: string | null
          is_controlled?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          inventory_item_id?: string
          cas_number?: string | null
          formula?: string | null
          hazard_class?: string[] | null
          msds_url?: string | null
          storage_requirements?: string | null
          handling_instructions?: string | null
          disposal_instructions?: string | null
          expiration_date?: string | null
          is_controlled?: boolean
          created_at?: string
        }
      }
      experiments: {
        Row: {
          id: string
          title: string
          subject: string
          level: ClassLevel
          semester: Semester
          description: string | null
          objectives: string[] | null
          materials: string[] | null
          tools_needed: string[] | null
          chemicals_needed: string[] | null
          procedures: Json | null
          safety_notes: string | null
          image_url: string | null
          video_url: string | null
          estimated_duration: number | null
          difficulty: Difficulty | null
          is_published: boolean
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          subject: string
          level: ClassLevel
          semester: Semester
          description?: string | null
          objectives?: string[] | null
          materials?: string[] | null
          tools_needed?: string[] | null
          chemicals_needed?: string[] | null
          procedures?: Json | null
          safety_notes?: string | null
          image_url?: string | null
          video_url?: string | null
          estimated_duration?: number | null
          difficulty?: Difficulty | null
          is_published?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          subject?: string
          level?: ClassLevel
          semester?: Semester
          description?: string | null
          objectives?: string[] | null
          materials?: string[] | null
          tools_needed?: string[] | null
          chemicals_needed?: string[] | null
          procedures?: Json | null
          safety_notes?: string | null
          image_url?: string | null
          video_url?: string | null
          estimated_duration?: number | null
          difficulty?: Difficulty | null
          is_published?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      lab_sessions: {
        Row: {
          id: string
          experiment_id: string | null
          class_id: string | null
          scheduled_date: string
          scheduled_time_start: string
          scheduled_time_end: string
          location: string | null
          status: SessionStatus
          notes: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          experiment_id?: string | null
          class_id?: string | null
          scheduled_date: string
          scheduled_time_start: string
          scheduled_time_end: string
          location?: string | null
          status?: SessionStatus
          notes?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          experiment_id?: string | null
          class_id?: string | null
          scheduled_date?: string
          scheduled_time_start?: string
          scheduled_time_end?: string
          location?: string | null
          status?: SessionStatus
          notes?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      student_reports: {
        Row: {
          id: string
          lab_session_id: string | null
          student_id: string | null
          experiment_id: string | null
          data_recorded: Json | null
          photos: string[] | null
          calculations: string | null
          conclusions: string | null
          status: ReportStatus
          grade: number | null
          grade_components: Json | null
          teacher_feedback: string | null
          submitted_at: string | null
          reviewed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          lab_session_id?: string | null
          student_id?: string | null
          experiment_id?: string | null
          data_recorded?: Json | null
          photos?: string[] | null
          calculations?: string | null
          conclusions?: string | null
          status?: ReportStatus
          grade?: number | null
          grade_components?: Json | null
          teacher_feedback?: string | null
          submitted_at?: string | null
          reviewed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          lab_session_id?: string | null
          student_id?: string | null
          experiment_id?: string | null
          data_recorded?: Json | null
          photos?: string[] | null
          calculations?: string | null
          conclusions?: string | null
          status?: ReportStatus
          grade?: number | null
          grade_components?: Json | null
          teacher_feedback?: string | null
          submitted_at?: string | null
          reviewed_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string | null
          title: string
          message: string
          type: NotificationType
          link: string | null
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          title: string
          message: string
          type?: NotificationType
          link?: string | null
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          title?: string
          message?: string
          type?: NotificationType
          link?: string | null
          is_read?: boolean
          created_at?: string
        }
      }
      stock_transactions: {
        Row: {
          id: string
          inventory_item_id: string | null
          transaction_type: TransactionType
          quantity: number
          reason: string | null
          lab_session_id: string | null
          recorded_by: string | null
          created_at: string
        }
        Insert: {
          id?: string
          inventory_item_id?: string | null
          transaction_type: TransactionType
          quantity: number
          reason?: string | null
          lab_session_id?: string | null
          recorded_by?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          inventory_item_id?: string | null
          transaction_type?: TransactionType
          quantity?: number
          reason?: string | null
          lab_session_id?: string | null
          recorded_by?: string | null
          created_at?: string
        }
      }
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type Inserts<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type Updates<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']

// Convenience types
export type Profile = Tables<'profiles'>
export type Class = Tables<'classes'>
export type InventoryCategory = Tables<'inventory_categories'>
export type InventoryItem = Tables<'inventory_items'>
export type Chemical = Tables<'chemicals'>
export type Experiment = Tables<'experiments'>
export type LabSession = Tables<'lab_sessions'>
export type StudentReport = Tables<'student_reports'>
export type Notification = Tables<'notifications'>
export type StockTransaction = Tables<'stock_transactions'>
