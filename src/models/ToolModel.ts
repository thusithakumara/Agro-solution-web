 export interface ToolModel {
    retingToolId:number;
    name: string;
    code: string;
    description?: string;
    day_price?: number | null;
    panalty?: number | null;
    status:string;
  }