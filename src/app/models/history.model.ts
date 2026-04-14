export interface IHistory {
  _id: string;
  updatedAt: Date;
  relatedEntityType: string;
  relatedEntityId: string;
  changes: {
    field: string;
    previous: any;
    current: any;
  }[];
}