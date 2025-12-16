import { TasksSidebar } from '@/components/tasks/sidebar/tasks-sidebar';
import { TaskHeader } from '@/components/task/header/task-header';
import { TaskBoard } from '@/components/task/board/task-board';
import { SidebarProvider } from '@/components/ui/sidebar';


export default function ManagementPage() {
    return (
        <SidebarProvider>
            <TasksSidebar />
            <div className="flex-1 flex flex-col overflow-hidden h-screen">
                <TaskHeader />
                <div className="px-4">

                </div>
                <main className="w-full h-full overflow-x-auto">
                    <TaskBoard />
                    {/* GRIDX CONTENT PLACEHOLDER: Task Management Strategy */}
                    {/* <div className="p-4 border-t">
              <h2 className="text-xl font-bold">GridX Task Management Protocol</h2>
              <p>[INSERT GRIDX STRATEGY HERE]</p>
          </div> */}
                </main>
            </div>
        </SidebarProvider>
    );
}
