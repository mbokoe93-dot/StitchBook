import React from 'react';
import { useLocalSearchParams } from 'expo-router';

import CreateOrderForm from '../components/CreateOrderForm';

export default function CreateOrderScreen(): React.JSX.Element {
  const { clientId, styleId } = useLocalSearchParams<{
    clientId?: string;
    styleId?: string;
  }>();

  return (
    <CreateOrderForm
      key={`${clientId ?? ''}:${styleId ?? ''}`}
      clientId={clientId}
      styleId={styleId}
    />
  );
}
