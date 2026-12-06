import { authFeatures, isDemoEmail } from "../../lib/auth-features.ts";
import { pilotConfig } from "../../lib/pilot-config.ts";

/**
 * Whether an account with this e-mail may hold admin rights. The shared demo accounts never do on a hosted site: their
 * passwords are public. The rule does not depend on the demo switch, so turning the demo accounts off cannot open it.
 */
export function adminEmailAllowed(email: string, env: Record<string, string | undefined>) {
  return !((pilotConfig(env).hosted || authFeatures(env).hostedDemo) && isDemoEmail(email));
}
