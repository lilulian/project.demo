export interface CRMLead {
  id: string;
  companyName: string;
  industry: string;
  primaryContact: string;
  dealSize: number;
  pipelineStage: string;
  expectedCloseDate: string;
  accountOwner: string;
  aiContextSummary: string;
}

export interface IntranetAnnouncement {
  id: string;
  title: string;
  department: string;
  author: string;
  publishDate: string;
  priority: 'High' | 'Medium' | 'Low';
  content: string;
}

export interface RecentActivity {
  id: string;
  timestamp: string;
  type: 'client_interaction' | 'document_upload' | 'internal_update' | 'announcement' | 'contract_update' | 'meeting' | 'pipeline_change';
  user: string;
  description: string;
}

export interface CentralDataPacket {
  crmLeads: CRMLead[];
  intranetAnnouncements: IntranetAnnouncement[];
  recentActivities: RecentActivity[];
}

export type ViewType = 'dashboard' | 'crm' | 'wiki';

export interface WidgetConfig {
  id: string;
  title: string;
  type: 'announcements' | 'activity' | 'analytics';
  visible: boolean;
  order: number;
}
