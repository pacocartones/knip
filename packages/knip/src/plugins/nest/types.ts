export type CompilerOptions = {
  builder?: string | { type: string; options?: { configPath?: string } };
  webpackConfigPath?: string;
};

type NestProject = {
  compilerOptions?: CompilerOptions;
  type?: string;
  entryFile?: string;
  sourceRoot?: string;
};

export type NestConfig = {
  collection?: string;
  compilerOptions?: CompilerOptions;
  entryFile?: string;
  projects?: Record<string, NestProject>;
};
