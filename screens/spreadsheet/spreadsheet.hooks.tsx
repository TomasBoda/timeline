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

/**
 * Hook that handles onboarding and tour initialization.
 * Starts the onboarding if the user has not yet been onboarded.
 * Starts the tour if the user has not yet completed it.
 * Does nothing if the user has finished both the onboarding and the tour.
 */
export const useInitializeOnboardingAndTour = ({
    user,
}: UseInitializeOnboardingAndTourProps) => {
    const tour = useTour();
    const dialog = useDialog();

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

/**
 * Hook that initializes the project's datasets
 */
export const useInitializeDatasets = ({
    datasets,
}: UseInitializeDatasetsProps) => {
    // store datasets in global state
    useEffect(() => {
        if (!datasets) return;

        DATASETS.clear();

        // append datasets to the global variable for datasets
        datasets.forEach((dataset) => {
            DATASETS.set(dataset.key, dataset);
        });
    }, [datasets]);
};

interface UseInitializeProjectProps {
    project?: Model.Project;
}

/**
 * Hook that initializes the project's data into the spreadsheet
 */
export const useInitializeProject = ({
    project,
}: UseInitializeProjectProps) => {
    const engine = useEngine();
    const spreadsheet = useSpreadsheet();

    useEffect(() => {
        if (!project || !spreadsheet.initialized) return;

        // initialize the spreadsheet data
        SpreadsheetData.setData(project.data.data);

        // build the dependency graph
        for (const cellId of Object.keys(project.data.data)) {
            engine.build(cellId as CellId);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [project, spreadsheet.initialized]);
};
