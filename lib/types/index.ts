export type NeedleType = '대바늘' | '코바늘' | '양쪽바늘' | '장갑바늘' | '기타'

export type YarnThickness = '레이스' | '핑거링' | 'DK' | '아란' | '벌키' | '점보' | '기타'

export type AccessoryType = '단수링' | '돗바늘' | '줄자' | '가위' | '단추' | '지퍼' | '기타'

export interface Needle {
  id: string
  user_id: string
  type: NeedleType
  size: string
  brand?: string
  material?: string
  memo?: string
  photos?: string[]
  price?: number
  purchase_link?: string
  is_favorite: boolean
  is_wishlist: boolean
  created_at: string
  updated_at: string
}

export interface Yarn {
  id: string
  user_id: string
  name: string
  brand?: string
  thickness: YarnThickness
  color?: string
  material?: string
  usage?: string
  weight_gram?: number
  length_meter?: number
  memo?: string
  photos?: string[]
  price?: number
  purchase_link?: string
  is_favorite: boolean
  is_wishlist: boolean
  created_at: string
  updated_at: string
}

export interface Accessory {
  id: string
  user_id: string
  name: string
  type: AccessoryType
  memo?: string
  photos?: string[]
  price?: number
  purchase_link?: string
  is_favorite: boolean
  is_wishlist: boolean
  created_at: string
  updated_at: string
}

export interface Pattern {
  id: string
  user_id: string
  name: string
  designer?: string
  category?: string
  difficulty?: string
  yarn_weight?: YarnThickness
  needle_size?: string
  memo?: string
  photos?: string[]
  price?: number
  purchase_link?: string
  is_favorite: boolean
  is_wishlist: boolean
  created_at: string
  updated_at: string
}

export type ProjectStatus = '계획중' | '진행중' | '완성' | '보류'

export interface Project {
  id: string
  user_id: string
  name: string
  status: ProjectStatus
  pattern_id?: string
  pattern?: Pattern
  start_date?: string
  end_date?: string
  memo?: string
  photos?: string[]
  created_at: string
  updated_at: string
}

export interface KnittingLink {
  id: string
  user_id: string
  name: string
  url: string
  description?: string
  category?: string
  created_at: string
}
