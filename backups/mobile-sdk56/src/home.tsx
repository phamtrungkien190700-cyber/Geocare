import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Action, Brand, Card, Heading, Icon, LinkButton, Page, styles, type IconName } from './ui';
import { color, radius, space } from './theme';
import { categories, type SupportRequest } from './mock';
import { MapArt } from './MapArt';

const tabs = [
  ['home','Trang chủ','home'], ['map','Bản đồ','pin'], ['requests','Yêu cầu','plus'],
  ['notifications','Thông báo','bell'], ['profile','Cá nhân','user'],
] as const satisfies readonly (readonly [string,string,IconName])[];
export type Tab = typeof tabs[number][0];
export function Tabs({active,go}: {active:Tab; go:(tab:Tab)=>void}) {
  return <View accessibilityRole="tablist" style={local.tabs}>
    {tabs.map(([id,label,icon])=><Pressable key={id} onPress={()=>go(id)} accessibilityRole="tab" accessibilityState={{selected:active===id}} style={[local.tab,active===id && local.active]}>
      <Icon name={icon} size={21} tint={active===id ? color.teal : color.muted}/><Text style={local.tabLabel}>{label}</Text>
    </Pressable>)}
  </View>;
}
export function RequestCard({data,onPress}: {data:SupportRequest;onPress:()=>void}) {
  return <Pressable accessibilityRole="button" onPress={onPress}><Card>
    <Text style={styles.label}>{data.category} · {data.level}</Text><Text style={styles.text}>{data.title}</Text>
    <Text style={styles.muted}>{data.description}</Text><Text style={styles.linkText}>{data.status}</Text>
  </Card></Pressable>;
}
export function Home({footer,recent,create,browse,notice,profile,trust,openRequest}: {
  footer:ReactNode; recent: SupportRequest | undefined; create:(category?:string)=>void; browse:()=>void;
  notice:()=>void; profile:()=>void; trust:()=>void; openRequest:(id:string)=>void;
}) {
  return <Page footer={footer}>
    <View style={styles.row}>
      <Brand/>
      <View style={local.toolbar}>
        <Pressable accessibilityRole="button" accessibilityLabel="Thông báo" style={local.circle} onPress={notice}><Icon name="bell" size={22}/></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Cá nhân" style={local.circle} onPress={profile}><Icon name="user" size={22}/></Pressable>
      </View>
    </View>
    <View style={local.hero}>
      <View style={StyleSheet.absoluteFill}><MapArt markers={false}/></View>
      <View style={local.greeting}><Heading title="Chào bạn"/><View style={local.location}><Icon name="pin" size={18}/><Text style={styles.label}>Khu vực minh họa</Text></View></View>
    </View>
    <Action label="Tôi cần hỗ trợ" tone="coral" icon="plus" onPress={()=>create()}/>
    <Action label="Tôi muốn hỗ trợ" tone="soft" icon="people" onPress={browse}/>
    <View style={local.categories}>
      {categories.map(item=><Pressable key={item.label} accessibilityRole="button" onPress={()=>create(item.label)} style={[local.category,item.accent && local.accent]}>
        <Icon name={item.icon} tint={item.accent ? color.coral : color.teal}/><Text style={local.categoryText}>{item.label}</Text>
      </Pressable>)}
    </View>
    <View style={styles.row}><Text accessibilityRole="header" style={styles.section}>Yêu cầu gần đây</Text><LinkButton label="Xem tất cả" onPress={browse}/></View>
    {recent ? <RequestCard data={recent} onPress={()=>openRequest(recent.id)}/> : <Card><Text style={styles.muted}>Chưa có yêu cầu gần đây.</Text></Card>}
    <Card><Text style={styles.section}>Hoạt động cộng đồng</Text><LinkButton label="Mạng lưới tình nguyện viên tin cậy" icon="shield" onPress={trust}/></Card>
  </Page>;
}
const local = StyleSheet.create({
  toolbar:{flexDirection:'row',alignItems:'center',gap:space.xs},
  circle:{width:48,height:48,borderRadius:24,backgroundColor:color.mint,alignItems:'center',justifyContent:'center'},
  hero:{minHeight:132,overflow:'hidden',borderRadius:radius.card,backgroundColor:color.mint,justifyContent:'center'},
  greeting:{alignSelf:'flex-start',margin:space.lg,padding:space.md,borderRadius:radius.field,backgroundColor:'#F4FAF6'},
  location:{flexDirection:'row',alignItems:'center',gap:space.xs},
  categories:{flexDirection:'row',flexWrap:'wrap',gap:space.sm},
  category:{flexGrow:1,flexBasis:63,minHeight:74,backgroundColor:color.field,borderRadius:radius.field,alignItems:'center',justifyContent:'center',gap:space.xs,padding:space.sm},
  accent:{backgroundColor:color.paleCoral},
  categoryText:{...styles.label,textAlign:'center'},
  tabs:{flexDirection:'row',alignItems:'stretch',paddingHorizontal:space.xs,paddingVertical:space.xs,borderTopWidth:1,borderColor:color.line,backgroundColor:color.paper},
  tab:{flex:1,minHeight:54,borderRadius:radius.field,justifyContent:'center',alignItems:'center',gap:2,paddingHorizontal:2,paddingVertical:space.xs},
  active:{backgroundColor:color.mint},
  tabLabel:{fontFamily:'InterSemiBold',fontSize:11,color:color.ink,textAlign:'center'},
});
