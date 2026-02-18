
export interface UserProfile {
  major: string;
  experience: string;
  hardSkills: string;
  coreNeeds: string;
}

export interface JobInfo {
  companyName: string;
  jdText: string;
}

export interface BehavioralDecoderItem {
  source: string;
  truth: string;
  risk_level: string;
  ui_box: {
    bg_color: string;
    accent_line: string;
    tag_label: string;
  };
}

export interface JobAnalysisResult {
  job_audit_report: {
    score_card: {
      match_score: number;
      score_vibe: string;
      ui_config: {
        bg_gradient: string[];
        text_color: string;
        roast_bubble_color: string;
      };
      one_sentence_roast: string;
    };
    behavioral_decoder: BehavioralDecoderItem[];
    salary_strategy_box: {
      current_market_avg: string;
      your_leverage: string;
      ui_box: {
        bg_color: string;
        accent_line: string;
        icon: string;
      };
    };
    career_health_check: {
      status: string;
      warning: string;
      ui_box: {
        bg_color: string;
        accent_line: string;
      };
    };
    job_optimization: {
      resume_pivots: string[];
      lethal_questions: string[];
      interview_tactics: {
        be_challenged_on: string;
        counter_response: string;
      };
    };
  };
}
