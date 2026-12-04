import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Action, Brand, Card, Choice, Field, Heading, Icon, LinkButton, Page, styles } from './ui';
import { RequestCard } from './home';
import { MapArt } from './MapArt';
import { categories, levels } from './mock';
import { canSendRequest, filterRequests } from './requestsModel';
import { color, radius, space } from './theme';
export function RequestList({
  items,
  footer,
  open,
  create
}) {
  const [query, setQuery] = useState('');
  const [own, setOwn] = useState(false);
  const matches = filterRequests(items, {
    query,
    own
  });
  return <Page footer={footer}>
    <Brand /><Heading title="Yêu cầu hỗ trợ" text="Tìm yêu cầu tại khu vực minh họa." />
    <View style={styles.wrap}><Choice label="Gần bạn" selected={!own} onPress={() => setOwn(false)} /><Choice label="Của tôi" selected={own} onPress={() => setOwn(true)} /></View>
    <Field label="Tìm yêu cầu" value={query} onChangeText={setQuery} />
    {matches.map(item => <RequestCard key={item.id} data={item} onPress={() => open(item.id)} />)}
    {matches.length === 0 && <Card><Text style={styles.text}>Chưa có yêu cầu phù hợp.</Text>{query !== '' && <LinkButton label="Xóa tìm kiếm" onPress={() => setQuery('')} />}</Card>}
    <Action label="Tạo yêu cầu hỗ trợ" tone="coral" icon="plus" onPress={create} />
  </Page>;
}
export function MapScreen({
  items,
  footer,
  open
}) {
  const [ready, setReady] = useState(false);
  const [category, setCategory] = useState();
  const [level, setLevel] = useState();
  const [distance, setDistance] = useState();
  const [filter, setFilter] = useState();
  const [centered, setCentered] = useState(false);
  const matches = filterRequests(items, {
    query: '',
    category,
    level,
    radius: distance
  });
  function clear() {
    setCategory(undefined);
    setLevel(undefined);
    setDistance(undefined);
  }
  return <Page footer={footer}>
    <Brand /><Heading title="Bản đồ" text="Khu vực minh họa" />
    <View style={styles.wrap}>
      <Choice label={category ?? 'Loại hỗ trợ'} selected={filter === 'category'} onPress={() => setFilter(filter === 'category' ? undefined : 'category')} />
      <Choice label={level ?? 'Mức độ'} selected={filter === 'level'} onPress={() => setFilter(filter === 'level' ? undefined : 'level')} />
      <Choice label={distance ? distance + ' km' : 'Khoảng cách'} selected={filter === 'distance'} onPress={() => setFilter(filter === 'distance' ? undefined : 'distance')} />
    </View>
    {filter && <View style={styles.wrap}>
      {filter === 'category' && categories.map(({
        label
      }) => <Choice key={label} label={label} selected={label === category} onPress={() => setCategory(label === category ? undefined : label)} />)}
      {filter === 'level' && levels.map(value => <Choice key={value} label={value} selected={value === level} onPress={() => setLevel(value === level ? undefined : value)} />)}
      {filter === 'distance' && [1, 2, 5].map(value => <Choice key={value} label={value + ' km'} selected={value === distance} onPress={() => setDistance(value === distance ? undefined : value)} />)}
      <LinkButton label="Đóng bộ lọc" onPress={() => setFilter(undefined)} />
    </View>}
    <View style={local.map}><MapArt markers={ready && matches.length > 0} /></View>
    {ready ? <>
      <LinkButton label="Về vùng minh họa" icon="pin" onPress={() => setCentered(true)} />
      {centered && <Text accessibilityLiveRegion="polite" style={styles.muted}>Đang xem vùng minh họa.</Text>}
      {matches[0] ? <RequestCard data={matches[0]} onPress={() => open(matches[0].id)} /> : <Card><Heading title="Chưa có yêu cầu gần đây" /><LinkButton label="Xóa bộ lọc" onPress={clear} /></Card>}
    </> : <Card><Heading title="Chưa bật vị trí" text="Bạn có thể xem khu vực minh họa mà không cấp quyền GPS." />
      <Action label="Chọn khu vực" onPress={() => setReady(true)} />
      <LinkButton label="Bật vị trí mô phỏng" onPress={() => setReady(true)} />
    </Card>}
  </Page>;
}
export function CreateRequest({
  initialCategory,
  back,
  send
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(initialCategory ?? '');
  const [level, setLevel] = useState();
  const [attempted, setAttempted] = useState(false);
  return <Page>
    <LinkButton label="Quay lại" icon="back" onPress={back} />
    <View style={local.smallMap}><MapArt markers={false} /></View>
    <Heading title="Tạo yêu cầu hỗ trợ" text="Cho cộng đồng biết bạn đang cần gì." />
    <Field label="Tiêu đề yêu cầu" value={title} onChangeText={setTitle} maxLength={80} error={attempted && !title.trim() ? 'Nhập tiêu đề.' : undefined} />
    <Field label="Mô tả chi tiết" value={description} onChangeText={setDescription} multiline maxLength={500} error={attempted && !description.trim() ? 'Nhập mô tả.' : undefined} />
    <Text style={styles.label}>Loại hỗ trợ</Text>
    <View style={styles.wrap}>{categories.map(({
        label
      }) => <Choice key={label} label={label} selected={label === category} onPress={() => setCategory(label)} />)}</View>
    <Text style={styles.label}>Mức độ khẩn cấp</Text>
    <View style={styles.wrap}>{levels.map(value => <Choice key={value} label={value} selected={level === value} onPress={() => setLevel(value)} />)}</View>
    {attempted && (!level || !category) && <Text accessibilityLiveRegion="polite" style={styles.error}>Chọn loại hỗ trợ và mức độ khẩn cấp.</Text>}
    <Card><Icon name="pin" /><Text style={styles.label}>Khu vực minh họa</Text><Text style={styles.muted}>Chỉ sử dụng vị trí giả trong buổi xem thử.</Text></Card>
    <Action label="Gửi yêu cầu hỗ trợ" icon="arrow" tone="coral" onPress={() => {
      setAttempted(true);
      if (level && canSendRequest({
        title,
        description,
        category,
        level
      })) send({
        title: title.trim(),
        description: description.trim(),
        category,
        level
      });
    }} />
  </Page>;
}
export function Dispatch({
  data,
  back,
  onArrive,
  complete
}) {
  const arriving = data.status === 'Đang đến';
  const [notice, setNotice] = useState('');
  return <Page>
    <LinkButton label="Quay lại" icon="back" onPress={back} />
    <Heading title="Theo dõi hỗ trợ" text={data.id + ' · ' + data.category} />
    <View style={local.map}><MapArt route={arriving} /></View>
    <Heading title={arriving ? "Minh đang đến" : "Đang điều phối"} text={arriving ? "Khoảng 5 phút · Khu vực minh họa" : "Đang tìm tình nguyện viên mẫu."} />
    <View style={styles.wrap}>{['Tìm TNV', 'Đã nhận', 'Đang đến', 'Hoàn tất'].map((step, index) => <Text key={step} style={index === (arriving ? 2 : 0) ? styles.linkText : styles.muted}>{step}</Text>)}</View>
    {arriving ? <><Card><Icon name="user" /><Text style={styles.section}>Minh · TNV mẫu</Text><Text style={styles.muted}>Đã xác thực · Uy tín 98</Text><Text style={styles.label}>Sửa xe máy · Sơ cứu</Text></Card>
    <Action label="Gọi điện" onPress={() => setNotice('Cuộc gọi chỉ được minh họa.')} />
    <Action label="Nhắn tin" tone="soft" onPress={() => setNotice('Tin nhắn chỉ được minh họa.')} />
    {notice !== '' && <Text accessibilityLiveRegion="polite" style={styles.muted}>{notice}</Text>}
    <LinkButton label="Xem màn hoàn tất mô phỏng" onPress={complete} /></> : <Action label="Mô phỏng tình nguyện viên đang đến" onPress={onArrive} />}
  </Page>;
}
export function Review({
  back,
  done
}) {
  const [stars, setStars] = useState(0);
  const [tags, setTags] = useState([]);
  const [comment, setComment] = useState('');
  const [trust, setTrust] = useState(false);
  return <Page>
    <LinkButton label="Quay lại" icon="back" onPress={back} />
    <Icon name="check" size={48} /><Heading title="Bạn đã được hỗ trợ!" text="Một lời cảm ơn, thêm gắn kết." />
    <Card><Text style={styles.section}>Minh · TNV mẫu</Text><Text style={styles.muted}>Đã xác thực · 98 điểm uy tín mô phỏng</Text></Card>
    <View style={styles.wrap}>{[1, 2, 3, 4, 5].map(value => <Choice key={value} label={value + ' ★'} selected={value === stars} onPress={() => setStars(value)} />)}</View>
    <View style={styles.wrap}>{['Tận tâm', 'Đúng giờ', 'Chuyên nghiệp'].map(tag => <Choice key={tag} label={tag} selected={tags.includes(tag)} onPress={() => setTags(current => current.includes(tag) ? current.filter(t => t !== tag) : [...current, tag])} />)}</View>
    <Field label="Nhận xét" value={comment} onChangeText={setComment} multiline maxLength={500} />
    <Choice label="Quan tâm đến Bảo lãnh tin cậy" selected={trust} onPress={() => setTrust(!trust)} checkbox />
    {trust && <Text style={styles.muted}>Lựa chọn minh họa. Chưa tạo quan hệ bảo lãnh.</Text>}
    <Action label="Gửi đánh giá mô phỏng" disabled={!stars} onPress={done} />
  </Page>;
}
export function Pending({
  title,
  text,
  back
}) {
  return <Page><LinkButton label="Quay lại" icon="back" onPress={back} /><Heading title={title} /><Card><Text style={styles.muted}>{text}</Text></Card></Page>;
}
const local = StyleSheet.create({
  map: {
    height: 260,
    overflow: 'hidden',
    borderRadius: radius.card
  },
  smallMap: {
    height: 125,
    overflow: 'hidden',
    borderRadius: radius.card
  }
});
