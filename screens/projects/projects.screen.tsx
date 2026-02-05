"use client";

import { Model } from "@/api/model";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import { DIALOGS, useDialog } from "@/hooks/useDialog";
import { Utils } from "@/utils/utils";
import {
    ArrowLeft,
    EllipsisVertical,
    ExternalLink,
    Folder,
    Plus,
    Trash2,
} from "lucide-react";
import React from "react";

const ProjectLogo = () => {
    return (
        <div className="flex h-6 w-6 cursor-default flex-col items-center justify-center rounded-md bg-(--selection-border)">
            <Folder
                className="text-primary size-3"
                strokeWidth={2}
                color="white"
                fill="var(--selection-bg)"
            />
        </div>
    );
};

interface ProjectsScreenProps {
    projects: Model.ProjectPartial[];
    recentProjects: Model.ProjectPartial[];
}

export const ProjectsScreen = ({
    projects,
    recentProjects,
}: ProjectsScreenProps) => {
    const dialog = useDialog();

    const onDeleteProjectClick = (project: Model.ProjectPartial) => {
        dialog.open(DIALOGS.PROJECT.DELETE, {
            project,
            callback: () => {
                window.location.href = "/spreadsheet/projects";
            },
        });
    };

    return (
        <div className="flex w-screen flex-col items-center">
            <div className="flex w-full max-w-[900px] flex-col items-start p-20">
                <h2 className="flex w-full flex-row items-center gap-3 text-2xl font-medium tracking-tight">
                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a href="/spreadsheet">
                        <Button variant="outline" size="icon-sm">
                            <ArrowLeft />
                        </Button>
                    </a>
                    Browse your projects
                    <div className="flex-1" />
                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a href="/spreadsheet">
                        <Button
                            variant="outline"
                            size="sm"
                            className="tracking-normal"
                        >
                            <Plus />
                            New project
                        </Button>
                    </a>
                </h2>

                <p className="text-md text-primary/65 mt-3 font-normal">
                    Browse through and manage your projects here.
                </p>

                {projects.length > 0 && recentProjects.length > 0 ? (
                    <>
                        <h3 className="text-md mt-10 font-medium tracking-tight">
                            Recent projects
                        </h3>

                        <div className="mt-3 flex w-full flex-col">
                            {recentProjects.map((project, index) => (
                                <React.Fragment key={project.id}>
                                    <a
                                        href={`/spreadsheet/${project.id}`}
                                        className="hover:bg-muted grid w-full cursor-default grid-cols-[auto_1fr_auto_auto] items-center gap-3 px-3.5 py-2.5 transition-colors"
                                    >
                                        <ProjectLogo />

                                        <h3 className="text-sm font-medium tracking-tight">
                                            {project.title}
                                        </h3>

                                        <p className="text-muted-foreground text-xs font-normal">
                                            {Utils.getFormattedTimeAgo(
                                                new Date(project.updated_at),
                                            )}
                                        </p>

                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    size="icon-sm"
                                                    className="ml-3"
                                                    onClick={(e) =>
                                                        e.preventDefault()
                                                    }
                                                >
                                                    <EllipsisVertical />
                                                </Button>
                                            </DropdownMenuTrigger>

                                            <DropdownMenuContent>
                                                <DropdownMenuGroup>
                                                    <a
                                                        href={`/spreadsheet/${project.id}`}
                                                    >
                                                        <DropdownMenuItem>
                                                            <ExternalLink />
                                                            Open
                                                        </DropdownMenuItem>
                                                    </a>

                                                    <DropdownMenuItem
                                                        onClick={() =>
                                                            onDeleteProjectClick(
                                                                project,
                                                            )
                                                        }
                                                    >
                                                        <Trash2 />
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuGroup>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </a>

                                    {index < projects.length - 1 && (
                                        <Separator />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>

                        <h3 className="text-md mt-10 font-medium tracking-tight">
                            All projects
                        </h3>

                        <div className="mt-3 flex w-full flex-col">
                            {projects.map((project, index) => (
                                <React.Fragment key={project.id}>
                                    <a
                                        href={`/spreadsheet/${project.id}`}
                                        className="hover:bg-muted grid w-full cursor-default grid-cols-[auto_1fr_auto_auto] items-center gap-3 px-3.5 py-2.5 transition-colors"
                                    >
                                        <ProjectLogo />

                                        <h3 className="text-sm font-medium tracking-tight">
                                            {project.title}
                                        </h3>

                                        <p className="text-muted-foreground text-xs font-normal">
                                            {Utils.getFormattedTimeAgo(
                                                new Date(project.updated_at),
                                            )}
                                        </p>

                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    size="icon-sm"
                                                    className="ml-3"
                                                    onClick={(e) =>
                                                        e.preventDefault()
                                                    }
                                                >
                                                    <EllipsisVertical />
                                                </Button>
                                            </DropdownMenuTrigger>

                                            <DropdownMenuContent>
                                                <DropdownMenuGroup>
                                                    <a
                                                        href={`/spreadsheet/${project.id}`}
                                                    >
                                                        <DropdownMenuItem>
                                                            <ExternalLink />
                                                            Open
                                                        </DropdownMenuItem>
                                                    </a>

                                                    <DropdownMenuItem>
                                                        <Trash2 />
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuGroup>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </a>

                                    {index < projects.length - 1 && (
                                        <Separator />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </>
                ) : (
                    <Empty className="bg-sidebar mt-10 w-full cursor-default border border-solid py-8! transition-colors">
                        <EmptyHeader>
                            <EmptyMedia variant="icon" className="border">
                                <Folder />
                            </EmptyMedia>

                            <EmptyTitle>No projects yet</EmptyTitle>

                            <EmptyDescription>
                                You don&apos;t have any projects yet.
                            </EmptyDescription>

                            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                            <a href="/spreadsheet">
                                <Button
                                    variant="outline"
                                    className="mt-3 rounded-full"
                                >
                                    <Plus />
                                    New project
                                </Button>
                            </a>
                        </EmptyHeader>
                    </Empty>
                )}
            </div>
        </div>
    );
};
