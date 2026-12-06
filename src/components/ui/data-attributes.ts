export const dataSizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

export type DataSize = (typeof dataSizes)[number];

export const dataShapes = [
  "none",
  "sm",
  "md",
  "lg",
  "xl",
  "full",
] as const;

export type DataShape = (typeof dataShapes)[number];

export type DataSizeProps = {
  "data-size"?: DataSize;
};

export type DataShapeProps = {
  "data-shape"?: DataShape;
};
