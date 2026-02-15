import { Model } from "@/api/model";

export type Datasets = Map<string, Model.DatasetPartial>;

export let DATASETS: Datasets = new Map();
