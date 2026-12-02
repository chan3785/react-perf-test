import logo from './logo.svg';
import './App.css';
import { Profiler, useRef, useState } from 'react';

// 키 입력 1회 동안 렌더된 컴포넌트 수 (Profiler onRender에서 표시 후 0으로 초기화)
let renderedCount = 0;

// 측정용 인위적 비용: 컴포넌트가 렌더될 때마다 2ms
function slow() {
  renderedCount += 1;
  const start = performance.now();
  while (performance.now() - start < 2) {}
}

/* ---------- Input 12 ---------- */

function NameInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="name" placeholder="이름" value={value} onChange={onChange}/>;
}

function NicknameInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="nickname" placeholder="닉네임" value={value} onChange={onChange}/>;
}

function EmailInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="email" type="email" placeholder="이메일" value={value} onChange={onChange}/>;
}

function PhoneInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="phone" type="tel" placeholder="전화번호" value={value} onChange={onChange}/>;
}

function CompanyInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="company" placeholder="회사" value={value} onChange={onChange}/>;
}

function JobTitleInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="jobTitle" placeholder="직책" value={value} onChange={onChange}/>;
}

function AddressInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="address" placeholder="주소" value={value} onChange={onChange}/>;
}

function AddressDetailInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="addressDetail" placeholder="상세주소" value={value} onChange={onChange}/>;
}

function ZipCodeInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="zipCode" placeholder="우편번호" value={value} onChange={onChange}/>;
}

function WebsiteInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="website" type="url" placeholder="웹사이트" value={value} onChange={onChange}/>;
}

function GithubInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="github" placeholder="GitHub" value={value} onChange={onChange}/>;
}

function BirthDateInput() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <input name="birthDate" type="date" value={value} onChange={onChange}/>;
}

/* ---------- Textarea 4 ---------- */

function BioTextarea() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <div>
      <textarea name="bio" placeholder="자기소개 (최대 300자)" maxLength={300} value={value} onChange={onChange}/>
      <p>{value.length} / 300자</p>
    </div>
  );
}

function CareerSummaryTextarea() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <textarea name="careerSummary" placeholder="경력 요약" value={value} onChange={onChange}/>;
}

function MotivationTextarea() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <textarea name="motivation" placeholder="지원 동기" value={value} onChange={onChange}/>;
}

function OtherRequestTextarea() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return <textarea name="otherRequest" placeholder="기타 요청" value={value} onChange={onChange}/>;
}

/* ---------- Radio 6 (그룹 1개 = 컴포넌트 1개) ---------- */

function PlanRadio() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <div>
      요금제
      <label><input type="radio" name="plan" value="Free" checked={value === 'Free'} onChange={onChange}/>Free</label>
      <label><input type="radio" name="plan" value="Basic" checked={value === 'Basic'} onChange={onChange}/>Basic</label>
      <label><input type="radio" name="plan" value="Pro" checked={value === 'Pro'} onChange={onChange}/>Pro</label>
      <label><input type="radio" name="plan" value="Enterprise" checked={value === 'Enterprise'} onChange={onChange}/>Enterprise</label>
    </div>
  );
}

function ContactMethodRadio() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <div>
      연락 방식
      <label><input type="radio" name="contactMethod" value="이메일" checked={value === '이메일'} onChange={onChange}/>이메일</label>
      <label><input type="radio" name="contactMethod" value="전화" checked={value === '전화'} onChange={onChange}/>전화</label>
      <label><input type="radio" name="contactMethod" value="문자" checked={value === '문자'} onChange={onChange}/>문자</label>
    </div>
  );
}

function CareerRangeRadio() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <div>
      경력 구간
      <label><input type="radio" name="careerRange" value="신입" checked={value === '신입'} onChange={onChange}/>신입</label>
      <label><input type="radio" name="careerRange" value="1~3년" checked={value === '1~3년'} onChange={onChange}/>1~3년</label>
      <label><input type="radio" name="careerRange" value="4~7년" checked={value === '4~7년'} onChange={onChange}/>4~7년</label>
      <label><input type="radio" name="careerRange" value="8년 이상" checked={value === '8년 이상'} onChange={onChange}/>8년 이상</label>
    </div>
  );
}

function WorkTypeRadio() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <div>
      근무 형태
      <label><input type="radio" name="workType" value="정규직" checked={value === '정규직'} onChange={onChange}/>정규직</label>
      <label><input type="radio" name="workType" value="계약직" checked={value === '계약직'} onChange={onChange}/>계약직</label>
      <label><input type="radio" name="workType" value="프리랜서" checked={value === '프리랜서'} onChange={onChange}/>프리랜서</label>
    </div>
  );
}

function BillingCycleRadio() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <div>
      결제 주기
      <label><input type="radio" name="billingCycle" value="월간" checked={value === '월간'} onChange={onChange}/>월간</label>
      <label><input type="radio" name="billingCycle" value="분기" checked={value === '분기'} onChange={onChange}/>분기</label>
      <label><input type="radio" name="billingCycle" value="연간" checked={value === '연간'} onChange={onChange}/>연간</label>
    </div>
  );
}

function NotificationFrequencyRadio() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <div>
      알림 빈도
      <label><input type="radio" name="notificationFrequency" value="실시간" checked={value === '실시간'} onChange={onChange}/>실시간</label>
      <label><input type="radio" name="notificationFrequency" value="하루 1회" checked={value === '하루 1회'} onChange={onChange}/>하루 1회</label>
      <label><input type="radio" name="notificationFrequency" value="주 1회" checked={value === '주 1회'} onChange={onChange}/>주 1회</label>
      <label><input type="radio" name="notificationFrequency" value="받지 않음" checked={value === '받지 않음'} onChange={onChange}/>받지 않음</label>
    </div>
  );
}

/* ---------- Checkbox 12 (체크박스 1개 = 컴포넌트 1개) ---------- */

function ReactCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="techReact" checked={value} onChange={onChange}/>React</label>;
}

function TypeScriptCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="techTypeScript" checked={value} onChange={onChange}/>TypeScript</label>;
}

function NextjsCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="techNextjs" checked={value} onChange={onChange}/>Next.js</label>;
}

function NodejsCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="techNodejs" checked={value} onChange={onChange}/>Node.js</label>;
}

function GraphqlCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="techGraphql" checked={value} onChange={onChange}/>GraphQL</label>;
}

function DockerCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="techDocker" checked={value} onChange={onChange}/>Docker</label>;
}

function AwsCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="techAws" checked={value} onChange={onChange}/>AWS</label>;
}

function TestingCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="techTesting" checked={value} onChange={onChange}/>테스트 자동화</label>;
}

function TermsAgreeCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="agreeTerms" checked={value} onChange={onChange}/>[필수] 서비스 이용약관 동의</label>;
}

function PrivacyAgreeCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="agreePrivacy" checked={value} onChange={onChange}/>[필수] 개인정보 수집·이용 동의</label>;
}

function AgeAgreeCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="agreeAge" checked={value} onChange={onChange}/>[필수] 만 14세 이상 확인</label>;
}

function MarketingAgreeCheckbox() {
  const [value, setValue] = useState(false);
  const onChange = (e) => setValue(e.target.checked);
  slow();
  return <label><input type="checkbox" name="agreeMarketing" checked={value} onChange={onChange}/>[선택] 마케팅 정보 수신 동의</label>;
}

/* ---------- Select 6 ---------- */

function RegionSelect() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <select name="region" value={value} onChange={onChange}>
      <option value="">지역 선택</option>
      <option>서울</option><option>경기</option><option>인천</option><option>부산</option>
      <option>대구</option><option>광주</option><option>대전</option><option>기타</option>
    </select>
  );
}

function JobGroupSelect() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <select name="jobGroup" value={value} onChange={onChange}>
      <option value="">직군 선택</option>
      <option>프론트엔드</option><option>백엔드</option><option>모바일</option>
      <option>데이터</option><option>디자인</option><option>PM</option>
    </select>
  );
}

function YearsSelect() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <select name="years" value={value} onChange={onChange}>
      <option value="">연차 선택</option>
      <option>신입</option><option>1년</option><option>2년</option><option>3년</option>
      <option>4~6년</option><option>7~9년</option><option>10년 이상</option>
    </select>
  );
}

function EducationSelect() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <select name="education" value={value} onChange={onChange}>
      <option value="">학력 선택</option>
      <option>고등학교 졸업</option><option>전문학사</option><option>학사</option><option>석사</option><option>박사</option>
    </select>
  );
}

function SalaryRangeSelect() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <select name="salaryRange" value={value} onChange={onChange}>
      <option value="">희망 연봉 구간 선택</option>
      <option>3천 미만</option><option>3~4천</option><option>4~5천</option><option>5~7천</option><option>7천 이상</option>
    </select>
  );
}

function LanguageSelect() {
  const [value, setValue] = useState('');
  const onChange = (e) => setValue(e.target.value);
  slow();
  return (
    <select name="language" value={value} onChange={onChange}>
      <option value="">사용 언어 선택</option>
      <option>한국어</option><option>영어</option><option>일본어</option><option>중국어</option>
    </select>
  );
}

/* ---------- App ---------- */

function App() {
  const count = useRef(0);
  const durationRef = useRef([]);

  const countSpanRef = useRef(null);
  const timeSpanRef = useRef(null);
  const renderedSpanRef = useRef(null);

  // 40개 Form 중 어느 것이 렌더돼도 호출된다 (App은 리렌더되지 않으므로 useEffect 대신 Profiler 사용)
  const handleRender = (id, phase, actualDuration) => {
    if (phase === 'mount') {
      renderedCount = 0;
      return;
    }
    const duration = actualDuration;

    count.current += 1;
    durationRef.current.push(duration)
    countSpanRef.current.textContent = count.current;
    // 키 입력 렌더 시간들의 평균 (최초 렌더는 위에서 제외)
    timeSpanRef.current.textContent =
      durationRef.current.reduce((sum, d) => sum + d, 0) / durationRef.current.length

    renderedSpanRef.current.textContent = renderedCount;
    renderedCount = 0;
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>리렌더링 횟수: <span ref={countSpanRef}>0</span>회</p>
        <p>키 입력 1회당 렌더 합계 (평균): <span ref={timeSpanRef}>0</span>ms</p>
        <p>키 입력 1회당 리렌더된 컴포넌트: <span ref={renderedSpanRef}>0</span>개</p>

        <Profiler id="forms" onRender={handleRender}>
          <NameInput/>
          <NicknameInput/>
          <EmailInput/>
          <PhoneInput/>
          <CompanyInput/>
          <JobTitleInput/>
          <AddressInput/>
          <AddressDetailInput/>
          <ZipCodeInput/>
          <WebsiteInput/>
          <GithubInput/>
          <BirthDateInput/>

          <BioTextarea/>
          <CareerSummaryTextarea/>
          <MotivationTextarea/>
          <OtherRequestTextarea/>

          <PlanRadio/>
          <ContactMethodRadio/>
          <CareerRangeRadio/>
          <WorkTypeRadio/>
          <BillingCycleRadio/>
          <NotificationFrequencyRadio/>

          <ReactCheckbox/>
          <TypeScriptCheckbox/>
          <NextjsCheckbox/>
          <NodejsCheckbox/>
          <GraphqlCheckbox/>
          <DockerCheckbox/>
          <AwsCheckbox/>
          <TestingCheckbox/>
          <TermsAgreeCheckbox/>
          <PrivacyAgreeCheckbox/>
          <AgeAgreeCheckbox/>
          <MarketingAgreeCheckbox/>

          <RegionSelect/>
          <JobGroupSelect/>
          <YearsSelect/>
          <EducationSelect/>
          <SalaryRangeSelect/>
          <LanguageSelect/>
        </Profiler>
      </header>
    </div>
  );
}

export default App;
