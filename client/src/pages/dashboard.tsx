import { MainLayout } from "@/components/layout/main-layout";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { RecentPrograms } from "@/components/dashboard/recent-projects";
import { TimeTrackingWidget } from "@/components/dashboard/time-tracking-widget";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { ActivityFeed } from "@/components/dashboard/activity-feed";

export default function Dashboard() {
  return (
    <MainLayout title="Dashboard">
      <div className="space-y-8">
        <StatsCards />
        <QuickActions />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <RecentPrograms />
          </div>
          <div className="space-y-8">
            <TimeTrackingWidget />
            <ActivityFeed />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}