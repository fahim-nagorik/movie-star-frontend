import { ReactNode } from "react";

export interface IChildren {
  children: ReactNode;
}

export interface IMeta {
  page: number;
  limit: number;
  total: number;
  totalPage?: number;
}

