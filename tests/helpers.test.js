import test from 'node:test';
import assert from 'node:assert/strict';
import {validateContact,repoAddress,apiError} from '../js/helpers.js';
test('빈 입력과 공백만 있는 필드는 각각 오류',()=>assert.deepEqual(Object.keys(validateContact({name:' ',email:'',message:'  '})),['name','email','message']));
test('정상 한국어 이름·이메일·본문',()=>assert.deepEqual(validateContact({name:'강준권',email:'jun@example.com',message:'현장 기록을 개선하고 싶습니다.'}),{}));
test('이메일 형식과 길이·메시지 길이 제한',()=>{assert.ok(validateContact({name:'준',email:'@example',message:'a'}).email); assert.ok(validateContact({name:'a'.repeat(81),email:'a@b.co',message:'a'.repeat(3001)}).name); assert.ok(validateContact({name:'준',email:'a@b.co',message:'a'.repeat(3001)}).message);});
test('외부 응답의 링크는 HTTPS GitHub만 허용',()=>{for(const html_url of ['javascript:alert(1)','https://evil.test','https://github.com.evil.test','http://github.com/a'])assert.equal(repoAddress({html_url}),null);assert.equal(repoAddress({html_url:'https://github.com/a/b'}),'https://github.com/a/b');});
test('API 오류: 제한·계정없음·일반 실패 안내',()=>{assert.match(apiError(403),/한도/);assert.match(apiError(429),/한도/);assert.match(apiError(404),/계정/);assert.match(apiError(500),/연결/);});
