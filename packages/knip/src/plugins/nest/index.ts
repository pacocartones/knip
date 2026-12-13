import type { Args } from '../../types/args.ts';
import type { Plugin, ResolveConfig } from '../../types/config.ts';
import { compact } from '../../util/array.ts';
import { type Input, toDependency, toEntry } from '../../util/input.ts';
import { join } from '../../util/path.ts';
import type { CompilerOptions, NestConfig } from './types.ts';

// https://docs.nestjs.com

const title = 'Nest';

const enablers = [/^@nestjs\/.*/];

const config = ['nest-cli.json', '.nestcli.json', '.nest-cli.json', 'nest.json'];

const bundlers = ['webpack', 'rspack'];

const getBundlerConfigs = ({ builder, webpackConfigPath }: CompilerOptions = {}) =>
  typeof builder === 'object' && bundlers.includes(builder.type)
    ? [webpackConfigPath, builder.options?.configPath]
    : [webpackConfigPath];

const resolveConfig: ResolveConfig<NestConfig> = async (config, options) => {
  const inputs: Input[] = config?.collection ? [toDependency(config.collection)] : [];
  const projects = Object.values(config?.projects ?? {});
  for (const id of compact([config, ...projects].flatMap(item => getBundlerConfigs(item?.compilerOptions)))) {
    inputs.push(toEntry(join(options.configFileDir, id)));
  }
  for (const project of projects) {
    if (project.type === 'library' || !project.sourceRoot) continue;
    const entryFile = project.entryFile ?? config.entryFile ?? 'main';
    const pattern = join(options.configFileDir, project.sourceRoot, `${entryFile}.{js,ts}`);
    inputs.push(toEntry(pattern, { production: true }));
  }
  return inputs;
};

const args: Args = {
  resolve: ['webpackPath', 'rspackPath'],
};

const plugin: Plugin = {
  title,
  enablers,
  config,
  resolveConfig,
  args,
};

export default plugin;
