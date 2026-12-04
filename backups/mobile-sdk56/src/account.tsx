import { useState, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { Action, Brand, Card, Choice, Heading, Icon, LinkButton, Page, styles } from './ui';
import { notifications } from './mock';

export function Notifications({footer,readIds,markRead}: {footer:ReactNode;readIds:string[];markRead:(id:string)=>void}) {
  const [onlyUnread,setOnlyUnread] = useState(false);
  const visible = notifications.filter(item=>!onlyUnread || (item.unread && !readIds.includes(item.id)));
  return <Page footer={footer}>
    <Brand/><Heading title="Thông báo"/>
    <View style={styles.wrap}><Choice label="Chưa đọc" selected={onlyUnread} onPress={()=>setOnlyUnread(true)}/><Choice label="Tất cả" selected={!onlyUnread} onPress={()=>setOnlyUnread(false)}/></View>
    {visible.map(item=>{
      const unread = item.unread&&!readIds.includes(item.id);
      return <Card key={item.id}><Icon name={item.icon}/><Text style={styles.section}>{item.title}</Text>
        <Text style={styles.muted}>{item.text}</Text>
        {unread ? <LinkButton label="Đánh dấu đã đọc" onPress={()=>markRead(item.id)}/> : <Text style={styles.label}>Đã đọc</Text>}
      </Card>;
    })}
    {!visible.length&&<Card><Icon name="bell"/><Heading title="Chưa có thông báo"/></Card>}
  </Page>;
}

export function Profile({footer,settings,pending}: {footer:ReactNode;settings:()=>void;pending:(title:string)=>void}) {
  return <Page footer={footer}>
    <Brand/><Heading title="Cá nhân"/>
    <Card><Icon name="user" size={48}/><Text style={styles.section}>Người dùng mẫu</Text><Text style={styles.muted}>Tình nguyện viên · Hồ sơ minh họa</Text><Text style={styles.label}>Đã xác thực · Uy tín 98</Text></Card>
    <Card><Text style={styles.section}>Sẵn sàng hỗ trợ</Text><Text style={styles.muted}>Trạng thái mẫu · Bán kính hoạt động 2 km</Text></Card>
    <Card>
      {['Mạng lưới tin cậy','Lịch sử hỗ trợ','Đánh giá'].map(label=><LinkButton key={label} label={label} onPress={()=>pending(label)}/>)}
      <LinkButton label="Cài đặt" onPress={settings}/>
    </Card>
  </Page>;
}

export function Settings({back,pending,signOut}: {back:()=>void;pending:(title:string)=>void;signOut:()=>void}) {
  return <Page>
    <LinkButton label="Quay lại" icon="back" onPress={back}/><Heading title="Cài đặt"/>
    <Card>{['Tài khoản','Thông báo','Quyền riêng tư','Quyền vị trí','Bán kính hoạt động','Bảo mật','Điều khoản'].map(label=><LinkButton key={label} label={label} onPress={()=>pending(label)}/>)}</Card>
    <Action label="Đăng xuất khỏi bản demo" tone="soft" onPress={signOut}/>
  </Page>;
}
