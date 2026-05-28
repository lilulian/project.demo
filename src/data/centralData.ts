import { CentralDataPacket } from '../types';

export const centralData: CentralDataPacket = {
  crmLeads: [
    {
      id: 'lead_001',
      companyName: 'Northstar Biologics',
      industry: 'Biotech Manufacturing',
      primaryContact: 'Elaine Mercer',
      dealSize: 185000,
      pipelineStage: 'Proposal Review',
      expectedCloseDate: '2026-06-18',
      accountOwner: 'Marcus Lee',
      aiContextSummary:
        'Northstar Biologics has shown strong interest in consolidating vendor management workflows after repeated audit preparation delays across two manufacturing sites. Elaine expressed concern that their current CRM stack lacks sufficient traceability for compliance reporting, particularly during FDA inspection cycles. Recent conversations have been positive overall, though procurement is requesting clearer implementation timelines before advancing to legal review.',
    },
    {
      id: 'lead_002',
      companyName: 'Aureline Capital Partners',
      industry: 'Private Equity',
      primaryContact: 'Daniel Sorrento',
      dealSize: 420000,
      pipelineStage: 'Security Assessment',
      expectedCloseDate: '2026-07-02',
      accountOwner: 'Priya Raman',
      aiContextSummary:
        'Aureline Capital is evaluating the platform as part of a broader digital operations modernization initiative spanning six portfolio companies. Their technology committee responded favorably to the AI-assisted reporting features but raised concerns regarding SSO compatibility with legacy identity providers. Momentum remains high, although the legal team flagged data residency requirements that may impact deployment architecture decisions.',
    },
    {
      id: 'lead_003',
      companyName: 'Velaris Shipping Group',
      industry: 'Global Logistics',
      primaryContact: 'Sofia Lindholm',
      dealSize: 97000,
      pipelineStage: 'Contract Negotiation',
      expectedCloseDate: '2026-05-30',
      accountOwner: 'Jordan Alvarez',
      aiContextSummary:
        'Velaris Shipping is attempting to reduce operational delays caused by fragmented communication between regional freight coordinators and customs teams. Sofia noted that leadership is frustrated with inconsistent reporting visibility across EMEA operations, particularly during peak shipment periods. Contract negotiations are progressing steadily, though pricing flexibility for additional user seats remains an active discussion point.',
    },
    {
      id: 'lead_004',
      companyName: 'Crestview Energy Systems',
      industry: 'Renewable Infrastructure',
      primaryContact: 'Hannah Okafor',
      dealSize: 260000,
      pipelineStage: 'Discovery',
      expectedCloseDate: '2026-08-14',
      accountOwner: 'Ethan Walsh',
      aiContextSummary:
        'Crestview Energy is exploring workflow automation tools to support rapid expansion across multiple offshore wind projects. Internal stakeholders appear aligned on the need for centralized operational reporting, but there is uncertainty around migration complexity from their existing SharePoint-based processes. Hannah emphasized that executive leadership expects measurable efficiency gains within the first quarter after rollout.',
    },
    {
      id: 'lead_005',
      companyName: 'Harborline Retail Holdings',
      industry: 'Retail Operations',
      primaryContact: "Miguel D'Arcy",
      dealSize: 143000,
      pipelineStage: 'Technical Validation',
      expectedCloseDate: '2026-06-25',
      accountOwner: 'Claire Bennett',
      aiContextSummary:
        'Harborline Retail is piloting the platform to improve communication consistency between regional store managers and corporate operations teams. Early feedback from pilot users has been positive, especially regarding the AI-powered search experience and centralized announcement feed. The primary friction point remains integration reliability with their legacy inventory management platform, which caused delays during sandbox testing.',
    },
    {
      id: 'lead_006',
      companyName: 'Summit Ridge Financial',
      industry: 'Commercial Banking',
      primaryContact: 'Olivia Chen',
      dealSize: 510000,
      pipelineStage: 'Executive Review',
      expectedCloseDate: '2026-06-10',
      accountOwner: 'Nathan Brooks',
      aiContextSummary:
        'Summit Ridge Financial is evaluating the platform for enterprise-wide collaboration modernization across operations, compliance, and client servicing divisions. Executive stakeholders reacted positively to the AI-generated client summaries and centralized search capabilities during the latest demo session. The remaining hesitation centers around onboarding speed and concerns that internal adoption may lag without stronger training documentation.',
    },
  ],
  intranetAnnouncements: [
    {
      id: 'announce_001',
      title: 'Q3 Strategic Realignment: Enterprise AI Enablement Initiative',
      department: 'Executive Operations',
      author: 'Rebecca Halvorsen',
      publishDate: '2026-05-21',
      priority: 'High',
      content:
        "Beginning in Q3, all customer-facing departments will transition to the unified AI workflow framework approved during last week's leadership summit. Teams will receive updated implementation timelines and revised operational KPIs by June 10. Department heads are expected to complete readiness assessments before the end of the current fiscal cycle.",
    },
    {
      id: 'announce_002',
      title: 'Platform Release v4.8.2 Deployed to Production',
      department: 'Product Engineering',
      author: 'Tariq Velasquez',
      publishDate: '2026-05-25',
      priority: 'Medium',
      content:
        'Version 4.8.2 introduces expanded semantic search indexing, faster dashboard rendering performance, and updated audit logging visibility for enterprise accounts. Engineering has resolved the intermittent notification sync issue affecting mobile users reported earlier this month. Teams should report any post-release anomalies directly through the internal Jira intake workflow.',
    },
    {
      id: 'announce_003',
      title: 'Internal Rollout: Atlas Knowledge Assistant',
      department: 'IT Services',
      author: 'Melissa Grant',
      publishDate: '2026-05-27',
      priority: 'High',
      content:
        'The Atlas Knowledge Assistant is now available company-wide to streamline policy lookup, onboarding support, and internal documentation search. Employees can access Atlas directly through the intranet sidebar beginning today. Training sessions for department champions will be scheduled throughout the first two weeks of June.',
    },
  ],
  recentActivities: [
    {
      id: 'activity_001',
      timestamp: '2026-05-28T08:14:00Z',
      type: 'client_interaction',
      user: 'Marcus Lee',
      description: 'Logged follow-up call with Northstar Biologics regarding compliance reporting requirements.',
    },
    {
      id: 'activity_002',
      timestamp: '2026-05-28T09:02:00Z',
      type: 'document_upload',
      user: 'Claire Bennett',
      description: 'Uploaded revised integration scope document for Harborline Retail Holdings.',
    },
    {
      id: 'activity_003',
      timestamp: '2026-05-28T10:21:00Z',
      type: 'internal_update',
      user: 'Product Engineering',
      description: 'Deployment verification completed for platform release v4.8.2.',
    },
    {
      id: 'activity_004',
      timestamp: '2026-05-28T11:08:00Z',
      type: 'client_interaction',
      user: 'Priya Raman',
      description: 'Received security questionnaire feedback from Aureline Capital Partners.',
    },
    {
      id: 'activity_005',
      timestamp: '2026-05-28T12:37:00Z',
      type: 'announcement',
      user: 'Melissa Grant',
      description: 'Published Atlas Knowledge Assistant rollout announcement to all employees.',
    },
    {
      id: 'activity_006',
      timestamp: '2026-05-28T13:42:00Z',
      type: 'contract_update',
      user: 'Jordan Alvarez',
      description: 'Updated contract redlines for Velaris Shipping Group procurement review.',
    },
    {
      id: 'activity_007',
      timestamp: '2026-05-28T14:19:00Z',
      type: 'meeting',
      user: 'Nathan Brooks',
      description: 'Completed executive solution walkthrough with Summit Ridge Financial leadership team.',
    },
    {
      id: 'activity_008',
      timestamp: '2026-05-28T15:03:00Z',
      type: 'pipeline_change',
      user: 'Ethan Walsh',
      description: 'Moved Crestview Energy Systems opportunity into active discovery planning.',
    },
  ],
};

