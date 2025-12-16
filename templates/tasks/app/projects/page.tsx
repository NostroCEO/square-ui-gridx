"use client";

import { TasksSidebar } from "@/components/tasks/sidebar/tasks-sidebar";
import { ProjectsTopBar } from "@/components/projects/projects-topbar";
import { ProjectsHeader } from "@/components/projects/projects-header";
import { ProjectsTimeline } from "@/components/projects/projects-timeline";
import { SidebarProvider } from "@/components/ui/sidebar";


export default function ProjectsPage() {
    return (
        <SidebarProvider className="bg-sidebar">
            <TasksSidebar />
            <div className="h-svh overflow-hidden lg:py-2 lg:pr-2 w-full">
                <div className="lg:border lg:rounded-2xl overflow-hidden flex flex-col items-center justify-start bg-container h-full w-full bg-background">
                    <ProjectsTopBar />
                    <ProjectsHeader />
                    <ProjectsTimeline />
                    {/* GRIDX CONTENT PLACEHOLDER: Strategy Audit Section */}
                    {/* <div className="p-4">
              <h2 className="text-xl font-bold">GridX Marketing Strategy Audit</h2>
              <p>[INSERT GRIDX STRATEGY HERE]</p>
          </div> */}
                </div>
            </div>
        </SidebarProvider>
    );
}
