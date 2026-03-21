export interface Profile {
  id: string; // user_id
  display_name: string;
  avatar_url?: string;
  total_winnings: number;
  created_at: string;
}

export interface Charity {
  id: string;
  name: string;
  description: string;
  image_url?: string;
  featured: number; // 0 or 1
  website_url?: string;
  created_at: string;
}

export interface Score {
  id: string;
  user_id: string;
  score: number;
  date: string; // ISO format
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  plan?: 'monthly' | 'yearly';
  status: 'active' | 'inactive' | 'lapsed' | 'cancelled';
  current_period_end?: string;
  charity_id?: string;
  charity_percentage: number; // min 10
  created_at: string;
}

export interface Draw {
  id: string;
  draw_date: string;
  numbers: number[]; // stored as JSON
  prize_pool_total: number;
  status: 'pending' | 'simulated' | 'published';
  logic: 'random' | 'algorithmic';
  created_at: string;
}

export interface Winner {
  id: string;
  draw_id: string;
  user_id: string;
  match_type: 3 | 4 | 5;
  prize_amount: number;
  proof_url?: string;
  status: 'pending' | 'verified' | 'paid';
  created_at: string;
}
