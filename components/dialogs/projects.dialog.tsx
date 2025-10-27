import { Model } from "@/api/model";
import { DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { ScrollArea } from "../ui/scroll-area";
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "../ui/button";
import { FolderClosed } from "lucide-react";

interface ProjectsDialogProps {
    user: Model.User;
    projects: Model.Project[];
    onClose: () => void;
}

export const ProjectsDialog = ({ projects, onClose }: ProjectsDialogProps) => {
    return (
        <>
            <DialogHeader>
                <DialogTitle>Browse projects</DialogTitle>

                <DialogDescription>
                    Browse and open your saved projects.
                </DialogDescription>
            </DialogHeader>

            {projects.length === 0 ? (
                <Empty className="bg-muted">
                    <EmptyHeader>
                        <EmptyMedia variant="icon">
                            <FolderClosed />
                        </EmptyMedia>

                        <EmptyTitle>No projects found</EmptyTitle>

                        <EmptyDescription>
                            It looks like you don&apos;t have any saved projects
                            yet.
                        </EmptyDescription>
                    </EmptyHeader>

                    <EmptyContent>
                        <Button onClick={onClose}>New project</Button>
                    </EmptyContent>
                </Empty>
            ) : (
                <ScrollArea className="max-h-[300px] w-full">
                    <div className="flex w-full flex-col gap-2">
                        {projects.map((project) => (
                            <a
                                href={`/spreadsheet/${project.id}`}
                                key={project.id}
                            >
                                <div className="bg-sidebar hover:bg-secondary flex w-full cursor-default flex-col gap-1 rounded-lg border p-3 px-4">
                                    <h3 className="text-sm font-semibold">
                                        {project.title}
                                    </h3>

                                    <p className="text-muted-foreground text-xs">
                                        {project.description}
                                    </p>
                                </div>
                            </a>
                        ))}
                    </div>
                </ScrollArea>
            )}

            {/* <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                </DialogClose>
            </DialogFooter> */}
        </>
    );
};
