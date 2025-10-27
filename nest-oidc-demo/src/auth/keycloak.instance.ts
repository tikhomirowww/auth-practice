// auth/keycloak.instance.ts
import session from 'express-session';
import Keycloak from 'keycloak-connect';
import { keycloakConfig } from './keycloak.config';

const memoryStore = new session.MemoryStore();

export const keycloak = new Keycloak({ store: memoryStore }, keycloakConfig);
export { memoryStore };
