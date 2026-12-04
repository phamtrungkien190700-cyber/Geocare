import test from 'node:test';
import assert from 'node:assert/strict';
import { confirmationIssue, demoCode, passwordIssue, validContact } from '../src/authModel.js';
import { canSendRequest, filterRequests } from '../src/requestsModel.js';

test('mock contact validation accepts email or phone and rejects malformed input', () => {
  for (const input of ['demo@example.test', '090 000 0000', '+84 (90) 000-0000']) assert.equal(validContact(input), true);
  for (const input of ['', 'test@', 'test @mail.test', '0123', '+-0900123456abc']) assert.equal(validContact(input), false);
});
test('password and confirmation expose missing, minimum and mismatch states', () => {
  assert.match(passwordIssue(''), /nhập mật khẩu/);
  assert.match(passwordIssue('abc'), /8/);
  assert.equal(passwordIssue('demoonly'), undefined);
  assert.match(confirmationIssue('demoonly','mismatch'), /chưa khớp/);
  assert.equal(confirmationIssue('demoonly','demoonly'), undefined);
  assert.match(demoCode, /^\d{6}$/);
});
const items = [
  {title:'Hỗ trợ y tế',description:'Khu vực minh họa',category:'Y tế', level:'Cao', distance:1,own:true},
  {title:'Cứu hộ xe',description:'Lân cận',category:'Cứu hộ xe', level:'Vừa', distance:2,own:false},
];
test('request filters combine query, ownership, category, urgency and radius', () => {
  assert.deepEqual(filterRequests(items,{query:'  Y TẾ ', own:true, category:'Y tế', level:'Cao', radius:1}),[items[0]]);
  assert.deepEqual(filterRequests(items,{query:'', radius:0}),[]);
  assert.deepEqual(filterRequests(items,{query:'', level:'Khẩn cấp'}),[]);
  assert.deepEqual(filterRequests(items,{query:''}),items);
});
test('request draft rejects whitespace and incomplete selections', () => {
  const draft={title:'Demo',description:'Mô tả',category:'Y tế',level:'Cao'};
  assert.equal(canSendRequest(draft),true);
  assert.equal(canSendRequest({...draft,title:'  '}),false);
  assert.equal(canSendRequest({...draft,category:''}),false);
  assert.equal(canSendRequest({...draft,level:undefined}),false);
});
