"use client";

import { Model } from "@/api/model";
import { SpreadsheetData } from "@/core/data";
import { DATASETS } from "@/core/spreadsheet-engine/datasets";
import { useEngine } from "@/hooks/engine/useEngine";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { useTour } from "@/hooks/general/useTour";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { useEffect } from "react";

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
        if (!spreadsheet.initialized) return;

        // start with an empty spreadsheet (clears data left over from a previously opened project)
        if (!project) {
            SpreadsheetData.reset();
            engine.rebuild();
            return;
        }

        // initialize the spreadsheet data and sheets
        SpreadsheetData.setData(
            { ...project.data.data },
            project.data.config.sheets,
        );
        spreadsheet.setActiveSheet(SpreadsheetData.getSheets()[0]);

        // build the dependency graph from scratch
        engine.rebuild({ sheets: SpreadsheetData.getSheets() });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [project, spreadsheet.initialized]);
};
