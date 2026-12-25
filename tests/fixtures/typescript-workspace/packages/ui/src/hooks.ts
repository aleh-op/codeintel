import { getFeature } from "@x/api";

export function tryGet() {
  const total = getFeature();
  return total > 1 ? getFeature : undefined;
}

export function label(size: number) {
  const total = size;
  return { total, size: total, tone() {} };
}
