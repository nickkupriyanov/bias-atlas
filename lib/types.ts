export type Bias = {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  everydayExample: string;
  workExample: string;
  howToNotice: string;
  antidote: string;
  relatedBiasIds: string[];
};

export type CategorySummary = {
  name: string;
  description: string;
  count: number;
};
