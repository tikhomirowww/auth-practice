import { KeycloakConfig } from 'keycloak-connect';

interface ExtendedKeycloakConfig extends KeycloakConfig {
  credentials: { secret: string };
}

export const keycloakConfig: ExtendedKeycloakConfig = {
  realm: 'nest-demo',
  'auth-server-url': 'http://localhost:8080/auth',
  'ssl-required': 'external',
  resource: 'nestjs-app',
  'confidential-port': 0,
  credentials: {
    secret: 'ZyfTf17dxAIrO2jbOusG2YSzGANl0TpB',
  },
};
