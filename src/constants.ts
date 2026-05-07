/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BriefingData, Email, Meeting, BusinessInsight, Expense } from './types';

export const MOCK_BRIEFING: BriefingData = {
  summary: "Today is focused on the Q3 Production Strategy and the Board Review. You have 4 high-priority items requiring attention before noon.",
  schedule: [
    { time: "09:00 AM", title: "Board Prep", context: "Reviewing the Capex proposal for the new Windsor facility." },
    { time: "11:30 AM", title: "Client: Global Logistics", context: "CEO follow-up regarding the Q2 delay; sentiment is currently 'Caution'." },
    { time: "02:00 PM", title: "Production Review", context: "Addressing the 5% capacity dip in the stamping plant." }
  ],
  priorityEmails: [
    { sender: "Sarah (Board)", subject: "Updated Q3 Forecast" },
    { sender: "Dept of Environment", subject: "Ref: Regulatory Audit Schedule" }
  ],
  openCommitments: [
    { title: "Review HR Budget", due: "Yesterday" },
    { title: "Approve SAP Quote", due: "Today" }
  ],
  marketSignals: [
    { title: "Aluminum Spot Price +4%", impact: 'negative' },
    { title: "Competitor 'ForgeCorp' files for Bankruptcy", impact: 'positive' }
  ]
};

export const MOCK_EMAILS: Email[] = [
  {
    id: '1',
    sender: 'John Smith (Global Logistics)',
    category: 'Key Client',
    subject: 'Escalation: Q2 Delivery Delays',
    summary: 'John is expressing frustration over the shipping delays in Windsor. He is hinting at a contract review if not resolved by Friday.',
    urgency: 'high',
    draftResponse: "Dear John, I've received your feedback regarding the Q2 delays. I am meeting with our Operations head at 2 PM today and will have a concrete recovery plan on your desk by 5 PM.",
    commitments: ['Provide recovery plan by Friday']
  },
  {
    id: '2',
    sender: 'Regulatory Board',
    category: 'Regulatory',
    subject: 'Safety Audit Notification',
    summary: 'Annual safety audit scheduled for June 15th. Documentation for Zone B must be uploaded by end of week.',
    urgency: 'medium',
    commitments: ['Upload Zone B documentation']
  }
];

export const MOCK_MEETINGS: Meeting[] = [
  {
    id: 'm1',
    title: 'Q3 Strategy Sync',
    time: '10:00 AM - 11:00 AM',
    attendees: ['VP Ops', 'CFO', 'Engineering Head'],
    objective: 'Finalize the automated assembly line timeline.',
    prepContext: 'Last week, Engineering requested a 2-week extension due to sensor shortages.',
    actionItems: [
      { text: 'Confirm PLC shipment date', status: 'pending' },
      { text: 'Update Capex sheet', status: 'completed' }
    ]
  }
];

export const MOCK_INSIGHTS: BusinessInsight[] = [
  {
    id: 'i1',
    account: 'Titan Manufacturing',
    type: 'Risk',
    description: 'Email sentiment has dropped 30% in 14 days. Primary concern: Spare parts lead times.',
    sentiment: 0.35,
    recommendation: 'Initiate a direct call to their VP of Procurement to offer priority shipping status.'
  },
  {
    id: 'i2',
    account: 'Stellar Auto',
    type: 'Opportunity',
    description: 'Meeting transcripts indicate a search for a new Tier-1 stamping partner for their EV line.',
    sentiment: 0.85,
    recommendation: 'Accelerate the presentation of our Windsor capacity expansion plan.'
  }
];

export const MOCK_EXPENSES: Expense[] = [
  {
    id: 'e1',
    vendor: 'Air Canada',
    date: '2026-04-12',
    amount: 1450.20,
    category: 'Travel - Board Meeting',
    status: 'Approved'
  },
  {
    id: 'e2',
    vendor: 'The Capital Grille',
    date: '2026-04-15',
    amount: 342.15,
    category: 'Meals - Client Dinner',
    status: 'Flagged',
    missingReceipt: true
  }
];
