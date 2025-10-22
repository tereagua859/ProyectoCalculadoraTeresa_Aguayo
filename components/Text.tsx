import React from 'react';
import { Text, TextProps } from 'react-native';

type TextoProps = TextProps & {
  autoAjuste?: boolean;
};

export default function Texto({ autoAjuste = false, ...props }: TextoProps) {
  return (
    <Text
      {...props}
      numberOfLines={autoAjuste ? 1 : undefined}
      adjustsFontSizeToFit={autoAjuste}
      style={[props.style, { fontFamily: 'SpaceMono_Regular' }]}
    >
      {props.children}
    </Text>
  );
}