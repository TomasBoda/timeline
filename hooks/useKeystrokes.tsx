import { Model } from "@/api/model";
import { useCallback, useEffect } from "react";
import { useDialog } from "./useDialog";
import { useFont } from "./useFont";
import { useRightSidebar } from "./useRightSidebar";
import { useStepper } from "./useStepper";

interface UseKeystrokesProps {
    user?: Model.User;
    project?: Model.Project;
    projects?: Model.ProjectPartial[];
}

export const useKeystrokes = ({
    user,
    project,
    projects,
}: UseKeystrokesProps) => {
    const dialog = useDialog();
    const rightSidebar = useRightSidebar();
    const stepper = useStepper();
    const font = useFont();

    const onKeyDown = useCallback(
        (event: KeyboardEvent) => {
            if (stepper.isPlaying) return;

            if (event.metaKey) {
                if (event.key === "s" && user) {
                    event.preventDefault();
                    dialog.open("save-project-dialog", { user, project });
                    return;
                }

                if (event.key === "g") {
                    event.preventDefault();
                    rightSidebar.toggle("graph");
                }

                if (event.key === "b") {
                    event.preventDefault();
                    font.onBoldClick();
                }

                if (event.key === "i") {
                    event.preventDefault();
                    font.onItalicClick();
                }

                if (event.key === "u") {
                    event.preventDefault();
                    font.onUnderlineClick();
                }
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [stepper.isPlaying, rightSidebar, user, project, projects, font],
    );

    useEffect(() => {
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [onKeyDown]);
};
