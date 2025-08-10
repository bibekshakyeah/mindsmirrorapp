import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Path } from 'react-native-svg';

export const Territory = ({ color = '#000', ...props }: SvgProps) => (
  <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      d="M12 2C8.686 2 6 4.686 6 8c0 5.25 6 12 6 12s6-6.75 6-12c0-3.314-2.686-6-6-6Zm0 8.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 4.5Z"
      fill={color}
    />
    <Path
      d="M5 16c-1.105 0-2 .895-2 2v2c0 1.105.895 2 2 2h14c1.105 0 2-.895 2-2v-2c0-1.105-.895-2-2-2H5Zm0 2h14v2H5v-2Z"
      fill={color}
      opacity={0.6}
    />
  </Svg>
);