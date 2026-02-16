"use client";

import { Model } from "@/api/model";
import { DATASETS } from "@/engine/datasets";
import { DIALOGS, useDialog } from "@/hooks/useDialog";
import { useEngine } from "@/hooks/useEngine";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { useTour } from "@/hooks/useTour";
import { useEffect } from "react";
import { SpreadsheetData } from "./spreadsheet.data";
import { CellId } from "./spreadsheet.model";

interface UseInitializeOnboardingAndTourProps {
    user?: Model.User;
}

export const useInitializeOnboardingAndTour = ({
    user,
}: UseInitializeOnboardingAndTourProps) => {
    const tour = useTour();
    const dialog = useDialog();

    // handle onboarding & tour
    useEffect(() => {
        if (!user) return;

        if (!user.onboarded) {
            dialog.open(DIALOGS.ONBOARDING, { user });
            return;
        }

        if (!user.tour) {
            tour.start();
            return;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user, dialog]);
};

interface UseInitializeDatasetsProps {
    datasets?: Model.Dataset[];
}

export const useInitializeDatasets = ({
    datasets,
}: UseInitializeDatasetsProps) => {
    // store datasets in global state
    useEffect(() => {
        if (!datasets) return;

        DATASETS.clear();

        datasets.forEach((dataset) => {
            DATASETS.set(dataset.key, dataset);
        });
    }, [datasets]);
};

interface UseInitializeProjectProps {
    project?: Model.Project;
}

export const useInitializeProject = ({
    project,
}: UseInitializeProjectProps) => {
    const engine = useEngine();
    const spreadsheet = useSpreadsheet();

    useEffect(() => {
        if (!project || !spreadsheet.initialized) return;
        SpreadsheetData.init(project.data.data);

        for (const cellId of Object.keys(project.data.data)) {
            engine.build(cellId as CellId);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [project, spreadsheet.initialized]);
};
