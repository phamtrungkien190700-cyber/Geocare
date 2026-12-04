import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { color } from './theme';
const blocks = [[9, 10, 75, 48], [100, 10, 70, 48], [188, 10, 65, 48], [270, 10, 80, 48], [9, 76, 75, 50], [100, 76, 70, 50], [188, 76, 65, 50], [270, 76, 80, 50], [9, 145, 75, 48], [100, 145, 70, 48], [188, 145, 65, 48], [270, 145, 80, 48], [9, 213, 75, 50], [100, 213, 70, 50], [188, 213, 65, 50], [270, 213, 80, 50]];
export function MapArt({
  markers = true,
  route = false
}) {
  return <Svg accessible={false} viewBox="0 0 360 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <Rect width="360" height="270" fill={color.map} />
    {blocks.map(([x, y, w, h]) => <Rect key={x + ':' + y} x={x} y={y} width={w} height={h} rx={9} fill={x > 250 && y < 125 ? '#CDE2CE' : '#DCE7DF'} />)}
    <Path d="M-15 59 370 253" stroke="#FFFFFF" strokeWidth={18} />
    <Path d="M-15 59 370 253" stroke="#D3BE80" strokeWidth={1.5} strokeDasharray="8 7" />
    {route && <Path d="M82 110H172V166H222" fill="none" stroke={color.teal} strokeWidth={6} strokeLinejoin="round" />}
    {markers && <>
      <Circle cx={222} cy={166} r={35} fill={color.teal} opacity={.1} />
      <Circle cx={222} cy={166} r={14} fill={color.coral} stroke={color.paper} strokeWidth={3} />
      <Circle cx={222} cy={166} r={4} fill={color.paper} />
      <Circle cx={82} cy={110} r={10} fill={color.teal} stroke={color.paper} strokeWidth={3} />
      <Circle cx={297} cy={87} r={10} fill={color.teal} stroke={color.paper} strokeWidth={3} />
    </>}
  </Svg>;
}
