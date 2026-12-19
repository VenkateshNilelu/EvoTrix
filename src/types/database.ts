export type EnquiryStatus = 'new' | 'in_review' | 'replied' | 'archived';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      user_roles: {
        Row: {
          user_id: string;
          role: 'admin' | 'editor';
          created_at: string;
        };
      };
      services: {
        Row: {
          id: string;
          slug: string;
          title: string;
          summary: string;
          problems_solved: string[];
          capabilities: string[];
          approach: string[];
          sort_order: number;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      portfolio_projects: {
        Row: {
          id: string;
          slug: string;
          title: string;
          category: string;
          summary: string;
          challenge: string;
          solution: string;
          stack: string[];
          is_sample: boolean;
          sample_note: string | null;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      enquiries: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string | null;
          company: string;
          project_type: string;
          budget_range: string;
          description: string;
          preferred_contact: 'Email' | 'Phone' | 'WhatsApp';
          reference_url: string | null;
          status: EnquiryStatus;
          admin_notes: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      testimonials: {
        Row: {
          id: string;
          author_name: string;
          author_role: string;
          quote: string;
          is_sample: boolean;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      faqs: {
        Row: {
          id: string;
          question: string;
          answer: string;
          sort_order: number;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      site_settings: {
        Row: {
          key: string;
          value: string;
          is_public: boolean;
          updated_at: string;
        };
      };
    };
  };
}
