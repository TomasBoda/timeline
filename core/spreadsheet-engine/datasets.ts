import { Model } from "@/api/model";

/** Type that represents datasets store  */
export type Datasets = Map<string, Model.DatasetPartial>;

/** Object that holds current project's datasets globally for easy access */
export let DATASETS: Datasets = new Map();
