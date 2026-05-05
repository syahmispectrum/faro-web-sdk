import { matchRoutes } from 'react-router';

import {
  initializeFaro as coreInit,
  createReactRouterV7DataOptions,
  getWebInstrumentations,
  ReactIntegration,
} from '@grafana/faro-react';
import type { Faro } from '@grafana/faro-react';
import { TracingInstrumentation } from '@grafana/faro-web-tracing';

import { env } from '../utils/env';

export function initializeFaro(): Faro {
  const faro = coreInit({
    url: env.faro.url,

    instrumentations: [
      ...getWebInstrumentations({
        captureConsole: true,
      }),

      new TracingInstrumentation(),
      new ReactIntegration({
        router: createReactRouterV7DataOptions({
          matchRoutes,
        }),
      }),
    ],
    app: {
      name: 'farotestapp',
      version: '1.0.0',
      environment: 'production',
    },

    trackResources: true,

    batching: {
      itemLimit: 100,
    },
  });

  faro.api.pushLog(['Faro was initialized']);

  return faro;
}
