
export enum UploadStatus {
  IDLE = 'IDLE',
  PARSING = 'PARSING',
  SENDING = 'SENDING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface MetaUserData {
  em?: string[];
  ph?: string[];
  fn?: string[];
  ln?: string[];
  client_ip_address?: string;
  client_user_agent?: string;
}

export interface MetaCustomData {
  value?: number;
  currency?: string;
  content_name?: string;
  content_category?: string;
  content_ids?: string[];
  contents?: { id: string; quantity: number }[];
  order_id?: string;
}

export interface MetaEvent {
  event_name: string;
  event_time: number;
  user_data: MetaUserData;
  custom_data?: MetaCustomData;
  action_source: 'system_generated';
}

export interface EventRow {
  event_name: string;
  event_time?: number;
  email?: string;
  phone?: string;
  first_name?: string;
  last_name?: string;
  ip_address?: string;
  user_agent?: string;
  value?: number;
  currency?: string;
  order_id?: string;
}
