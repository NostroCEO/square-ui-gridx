import { TasksSidebar } from "@/components/tasks/sidebar/tasks-sidebar";
import { CalendarHeader } from "@/components/calendar/calendar-header";
import { CalendarControls } from "@/components/calendar/calendar-controls";
import { CalendarView } from "@/components/calendar/calendar-view";
import { SidebarProvider } from "@/components/ui/sidebar";


export default function CalendarPage() {
    return (
        <SidebarProvider className="bg-sidebar">
            <TasksSidebar />
            <div className="h-svh overflow-hidden lg:p-2 w-full">
                <div className="lg:border lg:rounded-md overflow-hidden flex flex-col items-center justify-start bg-container h-full w-full bg-background">
                    <div className="w-full">
                        <CalendarHeader />

                        <CalendarControls />
                    </div>
                    <div className="flex-1 overflow-hidden w-full">
                        <CalendarView />
                    </div>
                    {/* GRIDX CONTENT PLACEHOLDER: Timeline/Calendar Strategy */}
                    {/* <div className="p-4 border-t">
              <h2 className="text-xl font-bold">GridX Campaign Timeline</h2>
              <p>[INSERT GRIDX STRATEGY HERE]</p>
          </div> */}
                </div>
            </div>
        </SidebarProvider>
    );
}
