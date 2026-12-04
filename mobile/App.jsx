import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, BackHandler, StatusBar, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { Auth } from './src/auth';
import { Home, Tabs } from './src/home';
import { CreateRequest, Dispatch, MapScreen, Pending, RequestList, Review } from './src/requests';
import { Notifications, Profile, Settings } from './src/account';
import { initialRequests, notifications } from './src/mock';
import { color } from './src/theme';
const start = {
  name: 'auth',
  screen: 'splash'
};
const home = {
  name: 'tab',
  tab: 'home'
};
export default function App() {
  const [fontsReady, fontError] = useFonts({
    InterRegular: Inter_400Regular,
    InterSemiBold: Inter_600SemiBold,
    InterBold: Inter_700Bold
  });
  if (fontError) return <View style={{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }}><Text>Không tải được phông chữ GeoCare.</Text></View>;
  if (!fontsReady) return <View style={{
    flex: 1,
    justifyContent: 'center',
    backgroundColor: color.mint
  }}><ActivityIndicator color={color.teal} /></View>;
  return <SafeAreaProvider><StatusBar barStyle="dark-content" /><GeoCare /></SafeAreaProvider>;
}
function GeoCare() {
  const [stack, setStack] = useState([start]);
  const [items, setItems] = useState(initialRequests);
  const [readIds, setReadIds] = useState([]);
  const [reviewedIds, setReviewedIds] = useState([]);
  const requestSequence = useRef(3);
  const current = stack[stack.length - 1] ?? start;
  const push = route => setStack(existing => [...existing, route]);
  const back = () => setStack(existing => existing.length > 1 ? existing.slice(0, -1) : existing);
  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length < 2) return false;
      setStack(existing => existing.slice(0, -1));
      return true;
    });
    return () => listener.remove();
  }, [stack.length]);
  const selectTab = tab => setStack([home, ...(tab === 'home' ? [] : [{
    name: 'tab',
    tab
  }])]);
  const create = category => push({
    name: 'create',
    category
  });
  const pending = (title, message = 'Mục này đang chờ thống nhất nghiệp vụ hoặc thiết kế chi tiết.') => push({
    name: 'pending',
    title,
    message
  });
  function openRequest(id) {
    const item = items.find(candidate => candidate.id === id);
    if (item?.own && reviewedIds.includes(id)) pending('Đánh giá', 'Đã gửi đánh giá mô phỏng trong phiên này. Lịch sử đánh giá đang chờ thiết kế.');else if (item?.own && item.status === 'Hoàn tất') push({
      name: 'review',
      id
    });else if (item?.own) push({
      name: 'dispatch',
      id
    });else if (item) pending(item.title, 'Chi tiết công khai và quyền tiếp nhận hỗ trợ đang chờ xác nhận. Khu vực minh họa.');
  }
  function send(draft) {
    const id = 'GC-' + String(requestSequence.current++).padStart(3, '0');
    setItems(previous => [{
      ...draft,
      id,
      status: 'Đang điều phối',
      distance: 0,
      own: true
    }, ...previous]);
    setStack(previous => [...previous.slice(0, -1), {
      name: 'dispatch',
      id
    }]);
  }
  function complete(id) {
    setItems(previous => previous.map(item => item.id === id ? {
      ...item,
      status: 'Hoàn tất'
    } : item));
    setStack(previous => [...previous.slice(0, -1), {
      name: 'review',
      id
    }]);
  }
  function signOut() {
    setItems(initialRequests);
    setReadIds([]);
    setReviewedIds([]);
    requestSequence.current = 3;
    setStack([{
      name: 'auth',
      screen: 'login'
    }]);
  }
  if (current.name === 'auth') {
    return <Auth screen={current.screen} back={back} signIn={() => setStack([home])} go={screen => {
      if (screen === 'intro' || screen === 'login') setStack([{
        name: 'auth',
        screen
      }]);else push({
        name: 'auth',
        screen
      });
    }} />;
  }
  if (current.name === 'create') return <CreateRequest back={back} initialCategory={current.category} send={send} />;
  if (current.name === 'settings') return <Settings back={back} pending={pending} signOut={signOut} />;
  if (current.name === 'pending') return <Pending title={current.title} text={current.message} back={back} />;
  if (current.name === 'review') return <Review back={back} done={() => {
    setReviewedIds(previous => [...previous, current.id]);
    Alert.alert('Đã gửi đánh giá mô phỏng', 'Điểm uy tín và bảo lãnh chưa được thay đổi.');
    selectTab('home');
  }} />;
  if (current.name === 'dispatch') {
    const item = items.find(candidate => candidate.id === current.id);
    return item ? <Dispatch data={item} back={back} onArrive={() => setItems(previous => previous.map(request => request.id === item.id ? {
      ...request,
      status: 'Đang đến'
    } : request))} complete={() => complete(item.id)} /> : <Pending title="Yêu cầu hỗ trợ" text="Không tìm thấy yêu cầu trong phiên này." back={back} />;
  }
  if (current.name !== 'tab') return null;
  const footer = <Tabs active={current.tab} go={selectTab} />;
  switch (current.tab) {
    case 'map':
      return <MapScreen items={items} footer={footer} open={openRequest} />;
    case 'requests':
      return <RequestList items={items} footer={footer} open={openRequest} create={() => create()} />;
    case 'notifications':
      return <Notifications footer={footer} readIds={readIds} markRead={id => setReadIds(previous => previous.includes(id) ? previous : [...previous, id])} />;
    case 'profile':
      return <Profile footer={footer} settings={() => push({
        name: 'settings'
      })} pending={pending} />;
    case 'home':
      return <Home footer={footer} unreadCount={notifications.filter(item => item.unread && !readIds.includes(item.id)).length} recent={items[0]} create={create} browse={() => selectTab('requests')} notice={() => selectTab('notifications')} profile={() => selectTab('profile')} trust={() => pending('Mạng lưới tin cậy')} openRequest={openRequest} />;
  }
}
