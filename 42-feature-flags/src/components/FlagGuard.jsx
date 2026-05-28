import { useFlagStore } from '../stores/flagStore';

export function useFlag(flagName, context) {
  return useFlagStore((s) => s.isEnabled(flagName, context));
}

export default function FlagGuard({ flag, context, fallback = null, children }) {
  const enabled = useFlagStore((s) => s.isEnabled(flag, context));
  if (!enabled) return fallback;
  return children;
}
