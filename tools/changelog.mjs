import conventionalChangelogCore from 'conventional-changelog-core';
import conventionalChangelogPreset from 'conventional-changelog-conventionalcommits';

const config = conventionalChangelogPreset();

conventionalChangelogCore(
  {
    config,
    releaseCount: 2,
  },
  { version: '0.1.1', linkCompare: false },
  undefined,
  undefined,
  { headerPartial: '' }
).pipe(process.stdout);
