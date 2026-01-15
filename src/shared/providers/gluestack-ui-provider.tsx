import type { PropsWithChildren } from 'react';

import { createProvider } from '@gluestack-ui/provider';
import { StyledProvider } from '@gluestack-style/react';
import { OverlayProvider } from '@gluestack-ui/overlay';
import { ToastProvider } from '@gluestack-ui/toast';
import { config } from '@/gluestack-ui.config';

const GluestackUIStyledProvider = createProvider({ StyledProvider });

export function GluestackUIProvider({ children }: PropsWithChildren) {
  return (
    <GluestackUIStyledProvider config={config} colorMode="dark">
      <OverlayProvider>
        <ToastProvider>{children}</ToastProvider>
      </OverlayProvider>
    </GluestackUIStyledProvider>
  );
}
