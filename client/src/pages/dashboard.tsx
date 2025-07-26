import { MainLayout } from "@/components/layout/main-layout";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { RecentPrograms } from "@/components/dashboard/recent-projects";
import { TimeTrackingWidget } from "@/components/dashboard/time-tracking-widget";
import { UpcomingTasks } from "@/components/dashboard/upcoming-tasks";
import { NotificationsFeed } from "@/components/dashboard/notifications-feed";

export default function Dashboard() {
  return (
    <MainLayout title="Dashboard">
      <StatsCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <RecentPrograms />
        <TimeTrackingWidget />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <UpcomingTasks />
        </div>
        <div>
          <NotificationsFeed />
        </div>
      </div>
    </MainLayout>
  );
}
