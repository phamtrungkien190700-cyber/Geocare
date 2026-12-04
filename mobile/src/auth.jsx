import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Action, Brand, Card, Choice, Field, Heading, Icon, LinkButton, Page, styles } from './ui';
import { color, radius, space } from './theme';
import { MapArt } from './MapArt';
import { confirmationIssue, demoCode, passwordIssue, validContact } from './authModel';
const intro = [{
  title: 'Hỗ trợ gần bạn',
  text: 'Tìm sự hỗ trợ từ cộng đồng gần bạn.',
  icon: 'shield'
}, {
  title: 'Kết nối tình nguyện viên',
  text: 'Gửi yêu cầu hoặc hỗ trợ người ở gần.',
  icon: 'pin'
}, {
  title: 'Mạng lưới tin cậy',
  text: 'Giữ kết nối với những người bạn tin cậy.',
  icon: 'people'
}];
export function Auth({
  screen,
  ...actions
}) {
  const [loginContact, setLoginContact] = useState('');
  const [recoveryContact, setRecoveryContact] = useState('');
  const [registrationNotice, setRegistrationNotice] = useState('');
  const { go } = actions;

  function navigate(next) {
    if (next === 'forgot') setRecoveryContact(loginContact);
    if (next === 'register' || next === 'forgot') setRegistrationNotice('');
    go(next);
  }

  function finishRegistration() {
    setRegistrationNotice('Đã hoàn tất đăng ký mô phỏng. Bạn có thể thử đăng nhập.');
    go('login');
  }

  if (screen === 'splash') return <Splash next={() => actions.go('intro')} />;
  if (screen === 'intro') return <Onboarding go={actions.go} />;
  if (screen === 'reset-success') return <Page>
    <Brand /><View style={local.symbol}><Icon name="check" size={48} /></View>
    <Heading title="Đã đặt lại mật khẩu" text="Bạn có thể đăng nhập lại bằng dữ liệu mô phỏng." />
    <Action label="Về đăng nhập" onPress={() => actions.go('login')} />
  </Page>;
  return <AuthForm
    key={screen}
    screen={screen}
    {...actions}
    go={navigate}
    finishRegistration={finishRegistration}
    savedContact={screen === 'login' ? loginContact : recoveryContact}
    saveContact={screen === 'login' ? setLoginContact : screen === 'forgot' ? setRecoveryContact : undefined}
    registrationNotice={screen === 'login' ? registrationNotice : ''}
  />;
}
function Splash({
  next
}) {
  const initialNext = useRef(next);
  useEffect(() => {
    const timer = setTimeout(() => initialNext.current(), 800);
    return () => clearTimeout(timer);
  }, []);
  return <Page><View style={local.splash}><Brand /><View style={local.progress} /></View></Page>;
}
function Onboarding({
  go
}) {
  const [step, setStep] = useState(0);
  const slide = intro[step] ?? intro[0];
  return <Page>
    <Brand /><View style={local.illustration}><View style={StyleSheet.absoluteFill}><MapArt markers={step === 1} /></View><View style={local.heroToken}><Icon name={slide.icon} size={84} /></View></View>
    <Heading title={slide.title} text={slide.text} />
    <Text style={styles.muted} accessibilityLabel={'Bước ' + (step + 1) + ' trên 3'}>{step + 1} / 3</Text>
    <View style={local.dots}>{intro.map((item, index) => <View key={item.title} style={[local.dot, index === step && local.activeDot]} />)}</View>
    <Action label={step === 2 ? 'Bắt đầu' : 'Tiếp tục'} onPress={() => step === 2 ? go('login') : setStep(step + 1)} />
    <LinkButton label="Bỏ qua" onPress={() => go('login')} />
  </Page>;
}
const labels = {
  login: 'Đăng nhập',
  register: 'Tạo tài khoản',
  forgot: 'Quên mật khẩu?',
  verify: 'Xác minh tài khoản',
  reset: 'Đặt lại mật khẩu'
};
function AuthForm({
  screen,
  go,
  signIn,
  back,
  savedContact,
  saveContact,
  finishRegistration,
  registrationNotice
}) {
  const [registrationContact, setRegistrationContact] = useState('');
  const contact = saveContact ? savedContact : registrationContact;
  const setContact = saveContact ?? setRegistrationContact;
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [code, setCode] = useState('');
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const timer = useRef(undefined);
  const nameInput = useRef(null);
  const contactInput = useRef(null);
  const phoneInput = useRef(null);
  const passwordInput = useRef(null);
  const confirmationInput = useRef(null);
  const codeInput = useRef(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  const login = screen === 'login';
  const register = screen === 'register';
  const forgot = screen === 'forgot';
  const verify = screen === 'verify';
  const reset = screen === 'reset';
  const usesContact = login || register || forgot;
  const usesPassword = login || register || reset;
  const contactError = usesContact && !(register ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim()) : validContact(contact)) ? register ? 'Nhập email hợp lệ.' : 'Nhập email hoặc số điện thoại hợp lệ.' : undefined;
  const phoneError = register && !/^\+?\d{9,15}$/.test(phone.replace(/[\s()-]/g, '')) ? 'Nhập số điện thoại hợp lệ.' : undefined;
  const nameError = register && !name.trim() ? 'Vui lòng nhập họ và tên.' : undefined;
  const secretError = usesPassword ? passwordIssue(password) : undefined;
  const confirmError = register || reset ? confirmationIssue(password, confirmation) : undefined;
  const codeError = verify && code !== demoCode ? 'Mã mô phỏng chưa đúng.' : undefined;
  function submit() {
    setAttempted(true);
    const firstInvalid = [
      [nameError, nameInput],
      [contactError, contactInput],
      [phoneError, phoneInput],
      [secretError, passwordInput],
      [confirmError, confirmationInput],
      [codeError, codeInput]
    ].find(([error]) => error);
    if (firstInvalid) {
      firstInvalid[1].current?.focus();
      return;
    }
    if ((register && !accepted) || timer.current) return;
    if (login) {
      setBusy(true);
      timer.current = setTimeout(signIn, 450);
    } else if (register) {
      finishRegistration();
    } else if (forgot) {
      go('verify');
    } else if (verify) {
      go('reset');
    } else {
      go('reset-success');
    }
  }
  const shown = error => attempted ? error : undefined;
  const button = login ? 'Đăng nhập' : register ? 'Đăng ký' : forgot ? 'Gửi mã xác minh' : verify ? 'Xác minh' : 'Lưu mật khẩu';
  return <Page>
    <View style={[local.authHeader, login && local.loginHeader]}><View style={StyleSheet.absoluteFill}><MapArt markers={login} /></View><View style={local.brandPanel}><Brand /></View></View>
    <View style={local.form}>
      {!login && <LinkButton label="Quay lại" icon="back" onPress={back} />}
      <Heading title={labels[screen]} text={verify ? 'Nhập mã mô phỏng để đặt lại mật khẩu.' : 'Chỉ sử dụng dữ liệu minh họa.'} />
      {registrationNotice ? <Card><Text accessibilityLiveRegion="polite" style={styles.text}>{registrationNotice}</Text></Card> : null}
      {register && <Field inputRef={nameInput} label="Họ và tên" value={name} onChangeText={setName} error={shown(nameError)} />}
      {usesContact && <Field inputRef={contactInput} label={register ? 'Email' : 'Email hoặc số điện thoại'} value={contact} onChangeText={setContact} autoCapitalize="none" autoCorrect={false} keyboardType={register ? 'email-address' : 'default'} error={shown(contactError)} />}
      {register && <Field inputRef={phoneInput} label="Số điện thoại" value={phone} onChangeText={setPhone} keyboardType="phone-pad" error={shown(phoneError)} />}
      {usesPassword && <>
        <Field inputRef={passwordInput} label={reset ? 'Mật khẩu mới' : 'Mật khẩu'} value={password} onChangeText={setPassword} secureTextEntry={!visible} autoCapitalize="none" autoCorrect={false} error={shown(secretError)} />
        {(register || reset) && <Field inputRef={confirmationInput} label="Xác nhận mật khẩu" value={confirmation} onChangeText={setConfirmation} secureTextEntry={!visible} autoCapitalize="none" autoCorrect={false} error={shown(confirmError)} />}
        <LinkButton label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} onPress={() => setVisible(!visible)} />
      </>}
      {verify && <>
        <Card><Text style={styles.muted}>Mã minh họa {demoCode}. Không có tin nhắn được gửi.</Text></Card>
        <Field inputRef={codeInput} label="Mã mô phỏng" value={code} onChangeText={setCode} keyboardType="number-pad" maxLength={6} error={shown(codeError)} />
        <LinkButton label="Gửi lại mã mô phỏng" onPress={() => setNotice('Mã minh họa vẫn là ' + demoCode + '.')} />
      </>}
      {notice ? <Text accessibilityLiveRegion="polite" style={styles.muted}>{notice}</Text> : null}
      {register && <>
        <Choice label="Tôi đồng ý với điều khoản mô phỏng" selected={accepted} checkbox onPress={() => setAccepted(!accepted)} />
        {attempted && !accepted && <Text accessibilityLiveRegion="polite" style={styles.error}>Bạn cần xác nhận để tiếp tục bản demo.</Text>}
      </>}
      {login && <LinkButton label="Quên mật khẩu?" onPress={() => go('forgot')} />}
      <Action label={busy ? 'Đang đăng nhập…' : button} onPress={submit} busy={busy} />
      {login && <LinkButton label="Chưa có tài khoản? Đăng ký" onPress={() => go('register')} />}
    </View>
  </Page>;
}
const local = StyleSheet.create({
  splash: {
    flex: 1,
    minHeight: 420,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xl,
    backgroundColor: color.mint,
    borderRadius: radius.sheet
  },
  progress: {
    width: 90,
    height: 5,
    borderRadius: 3,
    backgroundColor: color.teal
  },
  illustration: {
    height: 250,
    overflow: 'hidden',
    backgroundColor: color.mint,
    borderRadius: radius.sheet,
    alignItems: 'center',
    justifyContent: 'center'
  },
  heroToken: {
    padding: space.lg,
    borderRadius: 60,
    backgroundColor: '#E9F6F0EE'
  },
  symbol: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: color.mint,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center'
  },
  dots: {
    flexDirection: 'row',
    gap: space.sm
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: color.line
  },
  activeDot: {
    backgroundColor: color.teal
  },
  authHeader: {
    minHeight: 118,
    overflow: 'hidden',
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: color.mint
  },
  loginHeader: {
    minHeight: 190
  },
  brandPanel: {
    alignSelf: 'flex-start',
    backgroundColor: '#F4FAF6',
    padding: space.sm,
    borderRadius: radius.field
  },
  form: {
    gap: space.md
  }
});
