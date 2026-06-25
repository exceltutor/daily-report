const reportDateInput = document.getElementById('reportDate');
const messengerInput = document.getElementById('messengerInput');
const jiraInput = document.getElementById('jiraInput');
const sampleButton = document.getElementById('sampleButton');
const generateButton = document.getElementById('generateButton');
const aiGenerateButton = document.getElementById('aiGenerateButton');
const copyButton = document.getElementById('copyButton');
const resetButton = document.getElementById('resetButton');
const apiKeyInput = document.getElementById('apiKeyInput');
const saveApiKeyButton = document.getElementById('saveApiKeyButton');
const deleteApiKeyButton = document.getElementById('deleteApiKeyButton');
const apiKeyStatus = document.getElementById('apiKeyStatus');
const reportOutput = document.getElementById('reportOutput');
const summaryTableBody = document.getElementById('summaryTableBody');
const reportTitle = document.getElementById('reportTitle');
const reportGeneratedAt = document.getElementById('reportGeneratedAt');
const statusText = document.getElementById('statusText');
const reportMode = document.getElementById('reportMode');
const reportHint = document.getElementById('reportHint');
const downloadButton = document.getElementById('downloadButton');

const API_KEY_STORAGE_NAME = 'securex_api_key';
const OPENAI_RESPONSES_ENDPOINT = 'https://api.openai.com/v1/responses';
const MODEL_NAME = "gpt-4o-mini";

let latestReportBundle = null;

const sampleDate = '2026-05-27';
const sampleMessengerText = `# messenger_chat_sample.txt
# 용도: 모듈3 일일 업무보고서 자동 생성기 실습용 메신저 대화 샘플
# 주의: 모든 내용은 교육용 가상 데이터입니다. 실제 고객명, 계정, IP, 내부 URL, 장애 로그 원문은 포함하지 않았습니다.

============================================================
[SecureX 기술지원팀 메신저 대화 샘플]
일자: 2026-05-27
채널: #securex-support-daily
============================================================

09:05 박민준(기술지원)
어제 접수된 NAC 인증 실패 건 확인했습니다. 고객사 A 본사 일부 사용자에게만 발생했고, CWP 화면이 반복 표시된다고 합니다. 사용자 그룹 정책 변경 이력이 있어서 정책 매핑부터 확인하겠습니다.

09:12 이서연(보안분석)
EDR 위협 탐지 알림 건도 확인 필요합니다. 탐지 파일은 sample_tool.exe이고 ML 기반 탐지로 보입니다. 아직 다수 단말 확산은 확인되지 않았습니다. 오탐 가능성도 열어두고 파일 해시와 반복 발생 여부 확인하겠습니다.

09:20 김도윤(인프라)
지점 B의 Agent Offline 건은 방화벽 정책 변경 이후 발생한 것으로 보입니다. 현재 18대 정도 Agent 상태가 회색으로 표시됩니다. 네트워크 구간 차단 여부를 우선 확인하고 있습니다.

09:35 정하린(고객대응)
고객사 A 담당자에게 추가 확인 정보 요청 메일 보냈습니다. 사용자 ID, 발생 시각, CWP 화면 캡처, 동일 증상 사용자 수를 요청했습니다. 회신 오면 인증 로그와 정책 적용 상태를 같이 확인하겠습니다.

10:10 박민준(기술지원)
NAC 인증 실패 건은 외부 인증 서버 장애는 아닌 것으로 보입니다. 특정 부서 그룹에 신규 정책이 적용되면서 일부 사용자 그룹 매핑이 누락된 가능성이 있습니다.

10:25 이서연(보안분석)
EDR 탐지 건은 현재 단일 단말에서만 발생했습니다. 파일 해시는 내부 평판 DB에 등록되어 있지 않습니다. 고객에게 파일 경로, 발생 시각, 반복 발생 여부를 추가 요청하는 것이 좋겠습니다.

11:00 김도윤(인프라)
Agent Offline 건은 지점 B 방화벽에서 Policy Server 방향 통신 일부가 차단된 것으로 의심됩니다. 방화벽 정책 담당자에게 확인 요청했습니다. 오후 2시 전까지 1차 회신 예정입니다.

11:30 정하린(고객대응)
SSL 인증서 경고 문의도 들어왔습니다. 관리 콘솔 접속 시 Chrome과 Edge에서 모두 인증서 신뢰 경고가 보인다고 합니다. 최근 인증서 교체 작업 여부를 고객에게 확인 요청했습니다.

13:15 박민준(기술지원)
정책 미적용 건은 변경정책적용 누락 가능성이 있습니다. 관리 콘솔에서 정책 저장은 되었지만 일부 단말에 반영되지 않았습니다. Agent Offline 단말과 정책 미적용 단말이 겹치는지도 확인 중입니다.

14:05 이서연(보안분석)
EDR 탐지 건은 sample_tool.exe가 개발팀 빌드 도구에서 생성된 임시 실행 파일일 가능성이 있습니다. 바로 예외 처리하지 말고, 파일 해시와 배포 경로, 사용 부서 확인 후 검토해야 합니다.

14:40 김도윤(인프라)
지점 B 방화벽 정책 확인 결과, Agent KeepAlive 관련 통신이 일부 차단된 것으로 확인됐습니다. 방화벽 정책 수정 요청했고, 반영 후 Agent 상태가 정상으로 돌아오는지 모니터링하겠습니다.

15:10 정하린(고객대응)
고객사 A에서 인증 실패 사용자 목록을 전달했습니다. 비밀번호 정보는 포함하지 않았고, 사용자 ID와 발생 시간만 공유받았습니다. 민감정보는 마스킹 처리되어 있습니다.

15:45 박민준(기술지원)
인증 실패 건은 사용자 그룹 매핑 오류 가능성이 높습니다. 오늘 중 정책 그룹 조건 수정안을 정리하고, 내일 오전 고객과 함께 적용 여부를 확인할 예정입니다.

16:20 이서연(보안분석)
EDR 탐지 건은 아직 추가 탐지 없습니다. 오늘은 Low~Medium 수준으로 보고, 내일 오전까지 반복 탐지 여부를 모니터링하겠습니다.

16:45 김도윤(인프라)
Agent Offline 건은 방화벽 정책 반영 후 12대가 정상으로 돌아왔고, 6대는 아직 Offline입니다. 남은 단말은 Agent 서비스 상태와 로컬 방화벽 설정을 추가 확인해야 합니다.

17:20 정하린(고객대응)
오늘 고객 회신 필요한 항목 정리했습니다.
1. NAC 인증 실패: 추가 분석 중, 그룹 매핑 확인 예정
2. Agent Offline: 방화벽 정책 일부 수정 완료, 잔여 단말 확인 중
3. EDR 탐지: 단일 단말 탐지, 반복 여부 모니터링 중
4. SSL 인증서 경고: 인증서 교체 여부 확인 대기

17:45 박민준(기술지원)
내일 오전 우선순위는 NAC 정책 그룹 매핑 확인, Agent Offline 잔여 단말 점검, EDR 탐지 반복 여부 확인입니다. 업무보고서에는 고객 회신 완료/진행 중/이슈/내일 계획으로 정리하면 될 것 같습니다.
`;
const sampleJiraText = `ticket_id,task_type,title,owner,status,priority,due_date,customer,related_system,progress,issue_summary,next_action
SX-101,Incident,NAC 인증 실패 원인 분석,박민준,진행 중,High,2026-05-28,고객사 A,SecureX NAC,70%,사용자 그룹 매핑 오류 가능성 확인,정책 그룹 조건 재검토 후 고객과 적용 여부 확인
SX-102,Incident,지점 B Agent Offline 확인,김도윤,진행 중,High,2026-05-28,고객사 B,SecureX NAC Agent,80%,방화벽 정책 수정 후 일부 단말만 정상화,잔여 6대 Agent 서비스 및 로컬 방화벽 확인
SX-103,Security Review,EDR ML 탐지 이벤트 분석,이서연,모니터링,Medium,2026-05-29,고객사 C,SecureX EDR,60%,"단일 단말 ML 탐지, 오탐 가능성 존재",파일 해시와 반복 탐지 여부 모니터링
SX-104,Support,SSL 인증서 경고 문의 대응,정하린,대기,Medium,2026-05-28,고객사 D,SecureX Console,30%,인증서 교체 여부 확인 필요,고객 회신 수신 후 인증서 만료일 및 체인 확인
SX-105,Change,정책 미적용 단말 점검,박민준,진행 중,Medium,2026-05-29,고객사 A,SecureX Policy,50%,정책 저장 후 일부 단말에 반영 안 됨,변경정책적용 여부와 Agent 상태 비교
SX-106,Documentation,고객 회신용 1차 답변 정리,정하린,완료,Low,2026-05-27,공통,Customer Support,100%,고객별 진행 상황 정리 완료,내일 오전 업데이트 사항 반영
SX-107,Monitoring,EDR 탐지 반복 여부 모니터링,이서연,진행 중,Low,2026-05-28,고객사 C,SecureX EDR,40%,"추가 탐지 없음, 추적 필요",내일 오전 이벤트 재확인
SX-108,Infrastructure,방화벽 정책 변경 영향 확인,김도윤,완료,High,2026-05-27,고객사 B,Network,100%,Agent KeepAlive 관련 통신 일부 차단 확인,수정 후 잔여 단말 상태 모니터링
SX-109,Internal,일일 업무보고서 작성,정하린,진행 중,Low,2026-05-27,내부,Reporting,60%,각 담당자 진행상황 취합 중,메신저 대화와 티켓 상태 기반 보고서 초안 작성
SX-110,Follow-up,NAC 인증 실패 고객 미팅 준비,박민준,예정,Medium,2026-05-28,고객사 A,SecureX NAC,10%,내일 오전 고객과 정책 적용 결과 확인 예정,확인 항목 및 예상 질문 정리
`;

function getTodayDate() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.filter((part) => part.type !== 'literal').map((part) => [part.type, part.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

function setStatus(message) {
  statusText.textContent = message;
}

function setLocalModeNotice() {
  reportMode.textContent = '보고서 생성 방식: 로컬 샘플 생성';
  reportHint.textContent = '로컬 샘플 보고서는 API Key 없이 실행 가능합니다.';
}

function setAiModeNotice() {
  reportMode.textContent = '보고서 생성 방식: AI 생성';
  reportHint.textContent = 'OpenAI API를 사용해 보고서를 생성합니다.';
}

function safeGetLocalStorageValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function safeSetLocalStorageValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    return false;
  }
}

function safeRemoveLocalStorageValue(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    return false;
  }
}

function updateApiKeyStatus() {
  const storedKey = safeGetLocalStorageValue(API_KEY_STORAGE_NAME);
  apiKeyStatus.textContent = storedKey ? 'API Key 설정됨' : 'API Key 미설정';
  return storedKey;
}

function saveApiKey() {
  const value = apiKeyInput.value.trim();
  if (!value) {
    apiKeyStatus.textContent = 'API Key 미설정';
    setStatus('API Key를 입력해 주세요.');
    return;
  }

  const saved = safeSetLocalStorageValue(API_KEY_STORAGE_NAME, value);
  if (!saved) {
    apiKeyStatus.textContent = 'API Key 미설정';
    setStatus('API Key 저장 실패');
    return;
  }

  apiKeyInput.value = '';
  updateApiKeyStatus();
  setStatus('API Key 저장 완료');
}

function deleteApiKey() {
  safeRemoveLocalStorageValue(API_KEY_STORAGE_NAME);
  apiKeyInput.value = '';
  updateApiKeyStatus();
  setStatus('API Key 삭제 완료');
}

function normalizeText(text) {
  return text.replace(/\uFEFF/g, '').trim();
}

function parseCsv(text) {
  const source = normalizeText(text);
  if (!source) {
    return [];
  }

  const lines = source.split(/\r?\n/);
  const rows = [];

  for (let index = 1; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line) {
      continue;
    }

    const fields = [];
    let current = '';
    let insideQuotes = false;

    for (let i = 0; i < line.length; i += 1) {
      const char = line[i];

      if (char === '"') {
        if (insideQuotes && line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          insideQuotes = !insideQuotes;
        }
        continue;
      }

      if (char === ',' && !insideQuotes) {
        fields.push(current);
        current = '';
        continue;
      }

      current += char;
    }

    fields.push(current);

    if (fields.length < 12) {
      continue;
    }

    rows.push({
      ticket_id: fields[0] || '',
      task_type: fields[1] || '',
      title: fields[2] || '',
      owner: fields[3] || '',
      status: fields[4] || '',
      priority: fields[5] || '',
      due_date: fields[6] || '',
      customer: fields[7] || '',
      related_system: fields[8] || '',
      progress: fields[9] || '',
      issue_summary: fields[10] || '',
      next_action: fields.slice(11).join(',') || '',
    });
  }

  return rows;
}

function parseMessenger(text) {
  const source = normalizeText(text);
  if (!source) {
    return [];
  }

  const lines = source.split(/\r?\n/);
  const messages = [];
  let current = null;

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    if (!line.trim()) {
      continue;
    }

    const match = line.match(/^(\d{2}:\d{2})\s+(.+)$/);
    if (match) {
      current = {
        time: match[1],
        header: match[2].trim(),
        body: [],
      };
      messages.push(current);
      continue;
    }

    if (!current) {
      continue;
    }

    if (line.startsWith('#') || line.startsWith('=') || line.startsWith('[') || line.startsWith('일자:') || line.startsWith('채널:')) {
      continue;
    }

    current.body.push(line.trim());
  }

  return messages.map((item) => ({
    time: item.time,
    speaker: item.header,
    text: item.body.join(' ').replace(/\s+/g, ' ').trim(),
  }));
}

function shortText(text, maxLength = 70) {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }
  return `${normalized.slice(0, maxLength - 1)}…`;
}

function parseDateValue(value) {
  if (!value) {
    return null;
  }
  const [year, month, day] = value.split('-').map(Number);
  if ([year, month, day].some((part) => Number.isNaN(part))) {
    return null;
  }
  return new Date(year, month - 1, day);
}

function getNextDay(value) {
  const parsed = parseDateValue(value);
  if (!parsed) {
    return null;
  }
  const next = new Date(parsed);
  next.setDate(next.getDate() + 1);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(next);
}

function isHighPriority(row) {
  return row.priority === 'High';
}

function matchesAny(value, keywords) {
  return keywords.some((keyword) => (value || '').includes(keyword));
}

function formatDate(value) {
  const parsed = parseDateValue(value);
  if (!parsed) {
    return value || '미정';
  }
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(new Date(`${value}T12:00:00+09:00`));
}

function extractResponseText(responseData) {
  if (!responseData || typeof responseData !== 'object') {
    return '';
  }

  if (typeof responseData.output_text === 'string' && responseData.output_text.trim()) {
    return responseData.output_text.trim();
  }

  if (!Array.isArray(responseData.output)) {
    return '';
  }

  const chunks = [];

  for (const item of responseData.output) {
    if (!item || !Array.isArray(item.content)) {
      continue;
    }

    for (const content of item.content) {
      if (content && typeof content.text === 'string') {
        chunks.push(content.text);
      }
    }
  }

  return chunks.join('').trim();
}

function maskSensitiveText(text) {
  return text
    .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, '[마스킹 필요]')
    .replace(/\bhttps?:\/\/[^\s]+/gi, '[마스킹 필요]')
    .replace(/\bwww\.[^\s]+/gi, '[마스킹 필요]')
    .replace(/\bsk-[A-Za-z0-9]{20,}\b/g, '[마스킹 필요]');
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const value = item[key] || '기타';
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}

function getTopPriority(rows) {
  if (!rows.length) {
    return '추가 확인 필요';
  }

  if (rows.some((row) => row.priority === 'High')) {
    return 'High';
  }

  if (rows.some((row) => row.priority === 'Medium')) {
    return 'Medium';
  }

  if (rows.some((row) => row.priority === 'Low')) {
    return 'Low';
  }

  return '추가 확인 필요';
}

function getPrimaryOwner(rows) {
  const owner = rows.find((row) => row.owner && row.owner !== '공통' && row.owner !== '내부');
  return owner ? owner.owner : '추가 확인 필요';
}

function getJoinedTitles(rows, fallbackText) {
  if (!rows.length) {
    return fallbackText;
  }

  return rows
    .slice(0, 2)
    .map((row) => row.title || row.issue_summary || '추가 확인 필요')
    .join(', ');
}

function getNextActionText(rows) {
  if (!rows.length) {
    return '추가 확인 필요';
  }

  return rows
    .slice(0, 2)
    .map((row) => row.next_action || '추가 확인 필요')
    .join(' / ');
}

function pickCategoryRows(rows, predicate) {
  return rows.filter(predicate);
}

function buildSummaryRows(rows, messages, reportDate) {
  const nextDay = getNextDay(reportDate);
  const completedRows = pickCategoryRows(rows, (row) => row.status === '완료');
  const inProgressRows = pickCategoryRows(rows, (row) => row.status === '진행 중' || row.status === '모니터링');
  const issueRows = pickCategoryRows(
    rows,
    (row) => row.status === '대기' || row.status === '예정' || row.status === '지연' || row.status === '이슈',
  );
  const tomorrowRows = pickCategoryRows(
    rows,
    (row) => row.due_date === nextDay || /내일|다음/.test(row.next_action || ''),
  );
  const supportRows = pickCategoryRows(rows, (row) => row.priority === 'High' || row.status === '대기' || row.status === '추가 확인 필요');
  const issueMessage = findRelatedMessages(messages, ['NAC', 'Agent Offline', 'EDR', 'SSL']);
  const issueCombined = issueRows.length
    ? issueRows
    : issueMessage.length
      ? [{
          title: issueMessage[0].text,
          issue_summary: issueMessage[0].text,
          next_action: '추가 확인 필요',
          owner: getPrimaryOwner(rows),
          status: '추가 확인 필요',
          priority: '추가 확인 필요',
        }]
      : [];

  return [
    {
      구분: '완료 업무',
      주요내용: getJoinedTitles(completedRows, '완료된 주요 업무는 입력 데이터에서 확인되지 않았습니다.'),
      담당자: getPrimaryOwner(completedRows),
      상태: completedRows.length ? '완료' : '추가 확인 필요',
      우선순위: getTopPriority(completedRows),
      다음조치: getNextActionText(completedRows),
      강조: getTopPriority(completedRows) === 'High',
    },
    {
      구분: '진행 중 업무',
      주요내용: getJoinedTitles(inProgressRows, '진행 중으로 분류된 주요 업무가 없습니다.'),
      담당자: getPrimaryOwner(inProgressRows),
      상태: inProgressRows.some((row) => row.status === '진행 중') ? '진행 중' : inProgressRows.some((row) => row.status === '모니터링') ? '모니터링' : '추가 확인 필요',
      우선순위: getTopPriority(inProgressRows),
      다음조치: getNextActionText(inProgressRows),
      강조: getTopPriority(inProgressRows) === 'High',
    },
    {
      구분: '지연/이슈 업무',
      주요내용: getJoinedTitles(issueCombined, '지연 또는 이슈로 분류된 주요 업무가 없습니다.'),
      담당자: getPrimaryOwner(issueCombined),
      상태: issueRows.some((row) => row.status === '대기') ? '대기' : issueRows.some((row) => row.status === '예정') ? '예정' : '추가 확인 필요',
      우선순위: getTopPriority(issueCombined),
      다음조치: getNextActionText(issueCombined),
      강조: getTopPriority(issueCombined) === 'High',
    },
    {
      구분: '내일 예정 업무',
      주요내용: getJoinedTitles(tomorrowRows, '내일 확인할 예정 업무가 명확하지 않습니다.'),
      담당자: getPrimaryOwner(tomorrowRows),
      상태: tomorrowRows.length ? '예정' : '추가 확인 필요',
      우선순위: getTopPriority(tomorrowRows),
      다음조치: getNextActionText(tomorrowRows),
      강조: getTopPriority(tomorrowRows) === 'High',
    },
    {
      구분: '지원 필요 업무',
      주요내용: getJoinedTitles(supportRows, '추가 지원이 필요한 업무를 명확히 식별하지 못했습니다.'),
      담당자: getPrimaryOwner(supportRows),
      상태: '추가 확인 필요',
      우선순위: getTopPriority(supportRows),
      다음조치: getNextActionText(supportRows),
      강조: getTopPriority(supportRows) === 'High',
    },
  ];
}

function formatReportTitle(reportDate) {
  return reportDate ? `일일 업무보고서 (${reportDate})` : '일일 업무보고서';
}

function formatGenerationTimestamp(date = new Date()) {
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

function getReportFileName(reportDate) {
  const value = reportDate || getTodayDate();
  return `daily_report_${value}.txt`;
}

function buildSummaryTableText(summaryRows) {
  const headers = ['구분', '주요 내용', '담당자', '상태', '우선순위', '다음 조치'];
  const rows = summaryRows.map((row) => [row.구분, row.주요내용, row.담당자, row.상태, row.우선순위, row.다음조치]);
  const widths = headers.map((header, index) => Math.max(header.length, ...rows.map((row) => (row[index] || '').length)));

  const pad = (text, width) => String(text || '').padEnd(width, ' ');
  const line = `| ${headers.map((header, index) => pad(header, widths[index])).join(' | ')} |`;
  const separator = `|-${widths.map((width) => '-'.repeat(width)).join('-|-')}-|`;
  const body = rows.map((row) => `| ${row.map((cell, index) => pad(cell, widths[index])).join(' | ')} |`);

  return [line, separator, ...body].join('\n');
}

function renderSummaryTable(summaryRows) {
  summaryTableBody.innerHTML = '';

  if (!summaryRows.length) {
    const emptyRow = document.createElement('tr');
    emptyRow.className = 'empty-row';
    const emptyCell = document.createElement('td');
    emptyCell.colSpan = 6;
    emptyCell.textContent = '보고서를 생성하면 업무 현황 요약표가 표시됩니다.';
    emptyRow.appendChild(emptyCell);
    summaryTableBody.appendChild(emptyRow);
    return;
  }

  summaryRows.forEach((row) => {
    const tr = document.createElement('tr');
    if (row.강조) {
      tr.classList.add('summary-row-high');
    }

    const cells = [row.구분, row.주요내용, row.담당자, row.상태, row.우선순위, row.다음조치];
    cells.forEach((value, index) => {
      const td = document.createElement('td');
      td.textContent = value;
      if (index === 4) {
        td.classList.add('priority-cell');
        td.classList.add(`priority-${String(value).toLowerCase()}`);
      }
      tr.appendChild(td);
    });

    summaryTableBody.appendChild(tr);
  });
}

function buildReportTextBundle(bundle) {
  return [
    `## ${formatReportTitle(bundle.reportDate)}`,
    `생성 시각: ${bundle.generatedAt}`,
    '',
    '## 업무 현황 요약표',
    buildSummaryTableText(bundle.summaryRows),
    '',
    '## 일일 업무보고서 본문',
    bundle.bodyText,
    '',
  ].join('\n');
}

function renderReportBundle(bundle) {
  latestReportBundle = bundle;
  reportTitle.textContent = formatReportTitle(bundle.reportDate);
  reportOutput.textContent = bundle.bodyText;
  reportGeneratedAt.textContent = `생성 시각: ${bundle.generatedAt}`;
  renderSummaryTable(bundle.summaryRows);
  if (bundle.reportMode === 'ai') {
    setAiModeNotice();
  } else {
    setLocalModeNotice();
  }
}

function getCurrentReportBundle() {
  return latestReportBundle;
}

function resetReportDisplay() {
  latestReportBundle = null;
  reportTitle.textContent = '일일 업무보고서';
  reportOutput.textContent = '보고서가 아직 생성되지 않았습니다.\n샘플 데이터를 불러온 뒤 로컬 샘플 보고서 생성 버튼을 눌러 보세요.';
  reportGeneratedAt.textContent = '생성 시각: -';
  renderSummaryTable([]);
}

function normalizeReportBodyText(text) {
  return text
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (/^\[(.+)\]$/.test(trimmed)) {
        return `## ${trimmed.slice(1, -1)}`;
      }
      return line;
    })
    .join('\n');
}

function prioritizeRows(rows) {
  const priorityRank = {
    High: 3,
    Medium: 2,
    Low: 1,
  };

  const statusRank = {
    '진행 중': 4,
    모니터링: 3,
    예정: 2,
    대기: 1,
    완료: 0,
  };

  return [...rows].sort((left, right) => {
    const priorityGap = (priorityRank[right.priority] || 0) - (priorityRank[left.priority] || 0);
    if (priorityGap !== 0) {
      return priorityGap;
    }

    const statusGap = (statusRank[right.status] || 0) - (statusRank[left.status] || 0);
    if (statusGap !== 0) {
      return statusGap;
    }

    return (left.ticket_id || '').localeCompare(right.ticket_id || '');
  });
}

function findRelatedMessages(messages, terms) {
  return messages.filter((message) => terms.some((term) => message.text.includes(term) || message.speaker.includes(term)));
}

function findRelatedRows(rows, terms) {
  return rows.filter((row) =>
    terms.some((term) =>
      [row.title, row.issue_summary, row.next_action, row.related_system, row.task_type].some((value) =>
        (value || '').includes(term),
      ),
    ),
  );
}

function buildIssueSection(label, terms, messages, rows) {
  const relatedMessages = findRelatedMessages(messages, terms);
  const relatedRows = findRelatedRows(rows, terms);
  const row = relatedRows[0];
  const message = relatedMessages[0];

  const status = row ? `${row.status} / ${row.priority}` : '연결 데이터 없음';
  const messageSummary = message ? shortText(message.text, 72) : '메신저에서 직접 연결된 내용을 찾지 못했습니다.';
  const nextAction = row ? shortText(row.next_action, 72) : '다음 조치가 아직 등록되지 않았습니다.';

  return [
    `- ${label}`,
    `  상태: ${status}`,
    `  메신저 근거: ${messageSummary}`,
    `  JIRA 조치: ${nextAction}`,
  ].join('\n');
}

function formatTaskLine(row) {
  return [
    `- ${row.ticket_id} | ${row.title}`,
    `  담당자: ${row.owner} / 상태: ${row.status} / 우선순위: ${row.priority} / 진행률: ${row.progress}`,
    `  요약: ${row.issue_summary}`,
    `  다음 조치: ${row.next_action}`,
  ].join('\n');
}

function generateReport() {
  const reportDate = reportDateInput.value;
  const messengerText = messengerInput.value;
  const jiraText = jiraInput.value;

  if (!reportDate || !messengerText.trim() || !jiraText.trim()) {
    reportOutput.textContent = '보고서를 생성하려면 작성일, 메신저 대화 내용, JIRA 업무 데이터를 모두 입력해 주세요.';
    setStatus('입력 필요');
    return;
  }

  const messages = parseMessenger(messengerText);
  const rows = parseCsv(jiraText);

  if (!messages.length || !rows.length) {
    reportOutput.textContent = '입력된 데이터에서 보고서에 사용할 정보를 찾지 못했습니다. 샘플 데이터를 불러오거나 형식을 다시 확인해 주세요.';
    setStatus('형식 확인');
    return;
  }

  setLocalModeNotice();

  const activeRows = rows.filter((row) => row.status !== '완료');
  const completedRows = rows.filter((row) => row.status === '완료');
  const inProgressRows = rows.filter((row) => matchesAny(row.status, ['진행 중', '모니터링']));
  const issueRows = rows.filter((row) => matchesAny(row.status, ['대기', '예정', '지연', '이슈']));
  const highPriorityRows = rows.filter(isHighPriority);
  const nextDay = getNextDay(reportDate);
  const tomorrowRows = rows.filter((row) => row.due_date === nextDay || matchesAny(row.next_action, ['내일', '다음']));

  const countsByStatus = countBy(rows, 'status');
  const countsByPriority = countBy(rows, 'priority');
  const urgentRows = prioritizeRows(activeRows).slice(0, 4);

  const issueBlueprints = [
    { label: 'NAC 인증 실패', terms: ['NAC 인증 실패', '정책 그룹', 'CWP', '정책 매핑', '그룹 매핑'] },
    { label: 'Agent Offline', terms: ['Agent Offline', '방화벽', 'KeepAlive', 'Policy Server', '로컬 방화벽'] },
    { label: 'EDR 탐지', terms: ['EDR', 'sample_tool.exe', '탐지', '오탐', '해시'] },
    { label: 'SSL 인증서 경고', terms: ['SSL', '인증서', '신뢰 경고'] },
  ];

  const sections = issueBlueprints.map((item) => buildIssueSection(item.label, item.terms, messages, rows));
  const relatedSupportRows = [...issueRows, ...highPriorityRows.filter((row) => row.status !== '완료')].slice(0, 4);
  const internalMemoLines = [
    `- 메신저 ${messages.length}건과 JIRA ${rows.length}건을 기준으로 정리했습니다.`,
    `- 고우선순위 업무 ${highPriorityRows.length}건 중 ${highPriorityRows.filter((row) => row.status !== '완료').length}건이 아직 후속 확인이 필요합니다.`,
    `- 오늘은 ${prioritizeRows(activeRows)[0]?.ticket_id || '우선순위 업무 없음'}부터 먼저 확인하는 흐름이 적절합니다.`,
  ];

  const reportLines = [
    'SecureX일일 업무보고서 자동 생성기',
    `작성일: ${formatDate(reportDate)}`,
    '',
    '[일일 업무 요약]',
    `- 메신저 ${messages.length}건, JIRA ${rows.length}건을 기준으로 로컬 샘플 보고서를 생성했습니다.`,
    `- 완료 ${completedRows.length}건, 진행 중 ${inProgressRows.length}건, 이슈/대기 ${issueRows.length}건, High 우선순위 ${highPriorityRows.length}건입니다.`,
    `- 주요 상태 분포: ${Object.entries(countsByStatus).map(([key, value]) => `${key} ${value}건`).join(', ')}`,
    `- 우선순위 분포: ${Object.entries(countsByPriority).map(([key, value]) => `${key} ${value}건`).join(', ')}`,
    '',
    '[주요 완료 업무]',
    ...(completedRows.length ? completedRows.slice(0, 4).map(formatTaskLine) : ['- 완료된 업무가 없습니다.']),
    '',
    '[진행 중 업무]',
    ...(inProgressRows.length ? inProgressRows.slice(0, 4).map(formatTaskLine) : ['- 진행 중 업무가 없습니다.']),
    '',
    '[지연/이슈 사항]',
    ...(issueRows.length ? issueRows.slice(0, 3).map(formatTaskLine) : ['- 지연 또는 이슈로 분류된 업무는 없습니다.']),
    ...sections,
    '',
    '[내일 예정 업무]',
    ...(tomorrowRows.length ? tomorrowRows.slice(0, 4).map(formatTaskLine) : prioritizeRows(activeRows).slice(0, 3).map((row) => `- ${row.ticket_id} ${row.next_action}`)),
    '',
    '[지원 필요 사항]',
    ...(relatedSupportRows.length ? relatedSupportRows.map(formatTaskLine) : ['- 추가 지원이 필요한 업무는 현재 확인되지 않았습니다.']),
    '',
    '[내부 공유 메모]',
    ...internalMemoLines,
  ];

  const summaryRows = buildSummaryRows(rows, messages, reportDate);
  const bodyText = normalizeReportBodyText(reportLines.join('\n'));
  const generatedAt = formatGenerationTimestamp();
  renderReportBundle({
    reportDate,
    generatedAt,
    summaryRows,
    bodyText,
    reportMode: 'local',
  });
  setStatus('보고서 생성 완료');
}

async function generateAiReport() {
  const storedKey = safeGetLocalStorageValue(API_KEY_STORAGE_NAME);
  if (!storedKey) {
    reportOutput.textContent = 'API Key가 설정되지 않았습니다. 먼저 API Key를 입력해 주세요.';
    setStatus('API Key 필요');
    setLocalModeNotice();
    return;
  }

  const reportDate = reportDateInput.value;
  const messengerText = messengerInput.value.trim();
  const jiraText = jiraInput.value.trim();

  if (!reportDate || !messengerText || !jiraText) {
    reportOutput.textContent = '보고서를 생성하려면 작성일, 메신저 대화 내용, JIRA 업무 데이터를 모두 입력해 주세요.';
    setStatus('입력 필요');
    return;
  }

  setAiModeNotice();
  setStatus('AI 보고서 생성 중');

  const prompt = [
    '아래 입력을 바탕으로 SecureX 기술지원팀의 일일 업무보고서를 한국어로 작성해 주세요.',
    '출력은 반드시 아래 구조만 사용하고, 각 항목명은 그대로 유지해 주세요.',
    '[일일 업무 요약]',
    '[주요 완료 업무]',
    '[진행 중 업무]',
    '[지연/이슈 사항]',
    '[내일 예정 업무]',
    '[지원 필요 사항]',
    '[내부 공유 메모]',
    '각 항목은 짧은 문장과 불릿으로 간결하게 작성해 주세요.',
    `작성일: ${formatDate(reportDate)}`,
    '',
    '[메신저 대화 내용]',
    messengerText,
    '',
    '[JIRA 업무 데이터]',
    jiraText,
  ].join('\n');

  try {
    const response = await fetch(OPENAI_RESPONSES_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${storedKey}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        instructions: '너는 SecureX 기술지원팀의 보고서 작성 도우미다. 주어진 메신저 대화와 JIRA 업무 데이터를 바탕으로 업무보고서를 간결하고 정확하게 작성한다.',
        input: prompt,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API 요청 실패: ${response.status}`);
    }

    const data = await response.json();
    const text = extractResponseText(data);

    if (!text) {
      throw new Error('AI 응답에서 보고서 텍스트를 찾지 못했습니다.');
    }

    const summaryRows = buildSummaryRows(parseCsv(jiraText), parseMessenger(messengerText), reportDate);
    const bodyText = normalizeReportBodyText(text);
    const generatedAt = formatGenerationTimestamp();
    renderReportBundle({
    reportDate,
    generatedAt,
    summaryRows,
    bodyText,
    reportMode: 'ai',
  });
    setStatus('AI 보고서 생성 완료');
  } catch (error) {
    reportOutput.textContent = 'AI 보고서 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
    setStatus('AI 생성 실패');
  }
}

async function copyReport() {
  const text = reportOutput.textContent.trim();
  if (!text || text === '보고서가 아직 생성되지 않았습니다.\n샘플 데이터를 불러온 뒤 로컬 샘플 보고서 생성 버튼을 눌러 보세요.') {
    setStatus('복사할 내용 없음');
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    setStatus('복사 완료');
  } catch (error) {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(reportOutput);
    selection.removeAllRanges();
    selection.addRange(range);
    const copied = document.execCommand('copy');
    selection.removeAllRanges();
    setStatus(copied ? '복사 완료' : '복사 실패');
  }
}

async function copyCurrentReport() {
  const bundle = getCurrentReportBundle();
  if (!bundle) {
    setStatus('복사할 내용 없음');
    return;
  }

  const text = buildReportTextBundle(bundle);

  try {
    await navigator.clipboard.writeText(text);
    setStatus('복사 완료');
  } catch (error) {
    const fallbackArea = document.createElement('textarea');
    fallbackArea.value = text;
    fallbackArea.style.position = 'fixed';
    fallbackArea.style.opacity = '0';
    fallbackArea.style.pointerEvents = 'none';
    document.body.appendChild(fallbackArea);
    fallbackArea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(fallbackArea);
    setStatus(copied ? '복사 완료' : '복사 실패');
  }
}

async function downloadCurrentReport() {
  const bundle = getCurrentReportBundle();
  if (!bundle) {
    setStatus('다운로드할 보고서가 없습니다.');
    return;
  }

  const blob = new Blob([buildReportTextBundle(bundle)], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = getReportFileName(bundle.reportDate);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  setStatus('TXT 다운로드 완료');
}

async function loadSampleFile(fileName, fallbackText) {
  try {
    const response = await fetch(fileName);
    if (!response.ok) {
      throw new Error('샘플 파일을 불러오지 못했습니다.');
    }
    return await response.text();
  } catch (error) {
    return fallbackText;
  }
}

async function loadSamples() {
  const [messengerText, jiraText] = await Promise.all([
    loadSampleFile('messenger_chat_sample.txt', sampleMessengerText),
    loadSampleFile('jira_task_sample.csv', sampleJiraText),
  ]);

  reportDateInput.value = sampleDate;
  messengerInput.value = messengerText.trim();
  jiraInput.value = jiraText.trim();
  setLocalModeNotice();
  reportOutput.textContent = '샘플 데이터가 입력되었습니다.\n로컬 샘플 보고서 생성 버튼을 눌러 초안을 확인해 보세요.';
  setStatus('샘플 불러오기 완료');
}

function resetForm() {
  reportDateInput.value = getTodayDate();
  messengerInput.value = '';
  jiraInput.value = '';
  reportOutput.textContent = '蹂닿퀬?쒓? ?꾩쭅 ?앹꽦?섏? ?딆븯?듬땲??\n?섑뵆 ?곗씠?곕? 遺덈윭????濡쒖뺄 ?섑뵆 蹂닿퀬???앹꽦 踰꾪듉???뚮윭 蹂댁꽭??';
  setStatus('대기 중');
  setLocalModeNotice();
}

function resetCurrentState() {
  reportDateInput.value = getTodayDate();
  messengerInput.value = '';
  jiraInput.value = '';
  resetReportDisplay();
  setStatus('대기 중');
  setLocalModeNotice();
}

function buildAiReportPrompt(reportDate, messengerText, jiraText) {
  return [
    '너는 SecureX 기술지원팀의 팀장 공유용 일일 업무보고서 작성 도우미다.',
    '입력된 메신저 대화와 JIRA 업무 데이터를 종합해서 아래 구조만 사용해 보고서를 작성해라.',
    '문체는 팀장에게 공유할 수 있는 업무보고서 톤으로, 간결하지만 핵심이 분명해야 한다.',
    '입력 데이터에 없는 내용은 추측하지 말고 반드시 "추가 확인 필요"라고 표시해라.',
    '고객명, 계정, IP, 내부 URL, API Key 같은 민감정보가 있으면 그대로 노출하지 말고 "[마스킹 필요]"로 표시해라.',
    '반드시 아래 섹션 순서와 제목을 그대로 유지해라.',
    '[일일 업무 요약]',
    '[주요 완료 업무]',
    '[진행 중 업무]',
    '[지연/이슈 사항]',
    '[내일 예정 업무]',
    '[지원 필요 사항]',
    '[내부 공유 메모]',
    '각 섹션은 1~4개의 짧은 문장이나 불릿으로 구성해라.',
    `작성일: ${formatDate(reportDate)}`,
    '',
    '[메신저 대화 내용]',
    maskSensitiveText(messengerText),
    '',
    '[JIRA 업무 데이터]',
    maskSensitiveText(jiraText),
  ].join('\n');
}

async function generateAiReportOpenAI() {
  const storedKey = safeGetLocalStorageValue(API_KEY_STORAGE_NAME);
  if (!storedKey) {
    reportOutput.textContent = 'API Key가 설정되지 않았습니다. 먼저 API Key를 입력해 주세요.';
    setStatus('API Key 필요');
    setLocalModeNotice();
    return;
  }

  const reportDate = reportDateInput.value;
  const messengerText = messengerInput.value.trim();
  const jiraText = jiraInput.value.trim();

  if (!reportDate || !messengerText || !jiraText) {
    reportOutput.textContent = '보고서를 생성하려면 작성일, 메신저 대화 내용, JIRA 업무 데이터를 모두 입력해 주세요.';
    setStatus('입력 필요');
    return;
  }

  setAiModeNotice();
  setStatus('AI 보고서를 생성 중입니다...');
  reportOutput.textContent = 'AI 보고서를 생성 중입니다...';

  try {
    const response = await fetch(OPENAI_RESPONSES_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${storedKey}`,
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        instructions: '너는 SecureX 기술지원팀의 보고서 작성 도우미다. 입력 데이터만 근거로 한국어 업무보고서를 작성하고, 추측하지 말며 민감정보는 마스킹해야 한다.',
        input: buildAiReportPrompt(reportDate, messengerText, jiraText),
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API 요청 실패: ${response.status}`);
    }

    const data = await response.json();
    const text = extractResponseText(data);

    if (!text) {
      throw new Error('AI 응답에서 보고서 텍스트를 찾지 못했습니다.');
    }

    const summaryRows = buildSummaryRows(parseCsv(jiraText), parseMessenger(messengerText), reportDate);
    const bodyText = normalizeReportBodyText(text);
    const generatedAt = formatGenerationTimestamp();
    renderReportBundle({
    reportDate,
    generatedAt,
    summaryRows,
    bodyText,
    reportMode: 'ai',
  });
    setStatus('AI 보고서 생성 완료');
  } catch (error) {
    reportOutput.textContent = 'AI 보고서 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
    setStatus('AI 생성 실패');
  }
}

reportDateInput.value = getTodayDate();
setLocalModeNotice();
updateApiKeyStatus();

sampleButton.addEventListener('click', loadSamples);
generateButton.addEventListener('click', generateReport);
aiGenerateButton.addEventListener('click', generateAiReportOpenAI);
saveApiKeyButton.addEventListener('click', saveApiKey);
deleteApiKeyButton.addEventListener('click', deleteApiKey);
copyButton.addEventListener('click', copyCurrentReport);
downloadButton.addEventListener('click', downloadCurrentReport);
resetButton.addEventListener('click', resetCurrentState);




