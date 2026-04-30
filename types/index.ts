export type TargetExam = 'NEET' | 'JEE' | 'JKSSB' | 'FOUNDATION';

export type DashboardOverview = {
  totalStudents: number;
  activeBatches: number;
  attendanceRate: number;
  upcomingTests: number;
};

export type ActivityItem = {
  title: string;
  subtitle: string;
  date: string;
};

export type LeaderItem = {
  rank: number;
  name: string;
  score: number;
};
