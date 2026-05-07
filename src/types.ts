/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Module {
  BRIEFING = 'briefing',
  EMAIL = 'email',
  MEETINGS = 'meetings',
  INSIGHTS = 'insights',
  EXPENSES = 'expenses',
}

export enum Theme {
  DARK = 'dark',
  LIGHT = 'light',
  MINIMAL = 'minimal',
}

export interface BriefingData {
  summary: string;
  schedule: { time: string; title: string; context: string }[];
  priorityEmails: { sender: string; subject: string }[];
  openCommitments: { title: string; due: string }[];
  marketSignals: { title: string; impact: 'positive' | 'neutral' | 'negative' }[];
}

export interface Email {
  id: string;
  sender: string;
  category: 'Board' | 'Key Client' | 'Regulatory' | 'Internal' | 'Low Priority';
  subject: string;
  summary: string;
  urgency: 'high' | 'medium' | 'low';
  draftResponse?: string;
  commitments: string[];
}

export interface Meeting {
  id: string;
  title: string;
  time: string;
  attendees: string[];
  objective: string;
  prepContext: string;
  actionItems: { text: string; status: 'pending' | 'completed' }[];
  summary?: string;
}

export interface BusinessInsight {
  id: string;
  account: string;
  type: 'Opportunity' | 'Risk';
  description: string;
  sentiment: number; // 0-1
  recommendation: string;
}

export interface Expense {
  id: string;
  vendor: string;
  date: string;
  amount: number;
  category: string;
  status: 'Pending' | 'Flagged' | 'Approved';
  missingReceipt?: boolean;
}
