export interface DbStatusResponse {
  message: string;
  serverTime: string;
}

export interface Transaction {
  id: string;
  merchant: string;
  location: string;
  date: string;
  card_type: string;
  auth_code: string;
  amount: string;
  is_third_party: boolean;
  third_party_id?: string;
  third_party_name?: string;
  type: string;
  is_base: boolean;
  is_split: boolean;
  note?: string;
  is_tasa_cero?: boolean;
  parent_id?: string;
  linked_fixed_id?: string;
  linked_fixed_name?: string;
}

export interface ChartData {
  day: string;
  total: number;
}

export interface ThirdParty {
  id: string;
  name: string;
}

export interface Card {
  id: string;
  name: string;
  last_four: string;
  type: string;
  cutoff_day: number | null;
  network: string;
}

export interface ConfirmConfig {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  onConfirm: () => void;
}
