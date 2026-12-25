/** An adapter interface whose members are function-typed fields (#159). */
export interface RpmIndex {
  readIndex: (dir: string) => Promise<string>;
  limit: number;
  close(): void;
}

export class RealIndex implements RpmIndex {
  limit = 1;
  readIndex = async (dir: string) => dir;
  close() {}
}

export const fakeIndex: RpmIndex = {
  readIndex: async (dir) => dir,
  limit: 2,
  close() {},
};

const pipe = (f: () => number) => f;
export const getMatrix = pipe(() => 1);
