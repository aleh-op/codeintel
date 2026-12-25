import { type RpmIndex, getMatrix } from "./adapter";

export async function install(rpm: RpmIndex) {
  await rpm.readIndex("/x");
  rpm.close();
  return getMatrix();
}

export function pass(rpm: RpmIndex) {
  const read = rpm.readIndex;
  return [read, rpm.limit, getMatrix];
}
