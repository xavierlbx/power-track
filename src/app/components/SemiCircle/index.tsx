import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface SemiCircleProgressProps {
  progress: number;  
  radius: number;    
  strokeWidth: number; 
  backgroundColor: string; 
  progressColor: string;   
}

const SemiCircleProgress: React.FC<SemiCircleProgressProps> = ({ 
  progress, 
  radius, 
  strokeWidth, 
  backgroundColor, 
  progressColor 
}) => {
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress / 100);

  return (
    <View>
      <Svg height={radius + strokeWidth} width={radius * 2 + strokeWidth}>
        <Path
          d={`
            M ${strokeWidth / 2},${radius + strokeWidth / 2} 
            A ${radius},${radius} 0 0,1 ${radius * 2 + strokeWidth / 2},${radius + strokeWidth / 2}
          `}
          stroke={backgroundColor}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <Path
          d={`
            M ${strokeWidth / 2},${radius + strokeWidth / 2} 
            A ${radius},${radius} 0 0,1 ${radius * 2 + strokeWidth / 2},${radius + strokeWidth / 2}
          `}
          stroke={progressColor} 
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference} 
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
};

export default SemiCircleProgress;
