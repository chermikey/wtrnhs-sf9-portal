import { useState, useEffect, useMemo, useRef, useCallback } from 'react';

const ADVISER_PIN = '1234';
const ADMIN_PASSWORD = 'admin123';
const SCHOOL_LOGO_SRC = '/wtrnhs-logo.png';
const DEPED_LOGO_SRC = '/deped-logo.png';

const MONTHS = [
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
  'Jan',
  'Feb',
  'Mar',
  'Apr',
];

function createDefaultBackPage(adviserName = 'RICHARD R. RAQUEÑO') {
  const makeMonthMap = (val) =>
    MONTHS.reduce((acc, m) => {
      acc[m] = val;
      return acc;
    }, {});

  return {
    attendance: {
      classDays: makeMonthMap(''),
      daysPresent: makeMonthMap(''),
      daysAbsent: makeMonthMap(''),
    },
    comments: {
      term1: '',
      term2: '',
      term3: '',
    },
    parentSignatures: {
      term1: '',
      term2: '',
      term3: '',
    },
    transfer: {
      admittedToGrade: '',
      eligibleForGrade: '',
      adviserName,
      schoolHeadName: '',
      admittedIn: '',
      cancellationDate: '',
    },
  };
}

function EmblemBadge({
  src,
  fallbackText = 'WTR',
  size = 56,
  borderWidth = 3,
  fontSize = 14,
  shadow = false,
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: 'white',
        border: `${borderWidth}px solid #FFD54A`,
        color: '#0f7a3d',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '800',
        fontSize: `${fontSize}px`,
        overflow: 'hidden',
        flexShrink: 0,
        boxShadow: shadow ? '0 10px 25px rgba(0,0,0,0.22)' : 'none',
      }}
    >
      {!imgFailed ? (
        <img
          src={src}
          alt={fallbackText}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      ) : (
        <span>{fallbackText}</span>
      )}
    </div>
  );
}

const CURRICULUM_DATA = {
  'Basic Education Curriculum': {
    grades: ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'],
    defaultSubjects: [
      'Filipino',
      'English',
      'Mathematics',
      'Science',
      'Araling Panlipunan',
      'Edukasyon sa Pagpapakatao (EsP)',
      'Technology and Livelihood Education (TLE)',
      'MAPEH',
    ],
  },
  'Special Program in the Arts': {
    grades: ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'],
    defaultSubjects: [
      'Filipino',
      'English',
      'Mathematics',
      'Science',
      'Araling Panlipunan',
      'Edukasyon sa Pagpapakatao (EsP)',
      'Technology and Livelihood Education (TLE)',
      'MAPEH',
      'SPA Specialization',
    ],
  },
  'Senior High School': {
    grades: ['Grade 11', 'Grade 12'],
    defaultSubjects: [
      'Effective Communication / Mabisang Komunikasyon',
      'General Mathematics',
      'General Science',
      'Life and Career Skills',
      'Pag-aaral sa Kasaysayan at Lipunang Pilipino',
      'Elective / Specialized Subject 1',
      'Elective / Specialized Subject 2',
    ],
  },
};

const INITIAL_SECTIONS = {
  'Basic Education Curriculum|Grade 7': ['Daisy', 'Jasmine'],
  'Basic Education Curriculum|Grade 8': ['Narra', 'Mahogany', 'Molave'],
  'Basic Education Curriculum|Grade 9': ['Diamond', 'Pearl'],
  'Basic Education Curriculum|Grade 10': ['Aguinaldo', 'Luna'],
  'Special Program in the Arts|Grade 7': ['Amorsolo', 'Cruz'],
  'Special Program in the Arts|Grade 8': ['Canseco', 'Abelardo'],
  'Special Program in the Arts|Grade 9': ['Aquino', 'Francisco'],
  'Special Program in the Arts|Grade 10': ['Celerio', 'Tolentino'],
  'Senior High School|Grade 11': ['Machiavelli', 'Pythagoras', 'Voltaire'],
  'Senior High School|Grade 12': ['Aristotle', 'Socrates', 'Thompson'],
};

const INITIAL_STUDENTS = [
  {
    id: '123456789012',
    name: 'DELA CRUZ, JUAN',
    lrn: '123456789012',
    password: 'juan123',
    curriculum: 'Special Program in the Arts',
    gradeLevel: 'Grade 8',
    section: 'Canseco',
    classNo: '10',
    subjects: [
      { name: 'Filipino', t1: 88, t2: 89, t3: 91 },
      { name: 'English', t1: 87, t2: 88, t3: 90 },
      { name: 'Mathematics', t1: 86, t2: 87, t3: 89 },
      { name: 'Science', t1: 89, t2: 90, t3: 91 },
      { name: 'Araling Panlipunan', t1: 88, t2: 89, t3: 90 },
      { name: 'Edukasyon sa Pagpapakatao (EsP)', t1: 91, t2: 92, t3: 93 },
      {
        name: 'Technology and Livelihood Education (TLE)',
        t1: 90,
        t2: 91,
        t3: 92,
      },
      { name: 'MAPEH', t1: 91, t2: 92, t3: 93 },
      { name: 'SPA Specialization', t1: 93, t2: 94, t3: 95 },
    ],
    backPage: createDefaultBackPage('RICHARD R. RAQUEÑO'),
  },
  {
    id: '123456789013',
    name: 'REYES, MARIA CLARA',
    lrn: '123456789013',
    password: 'maria123',
    curriculum: 'Basic Education Curriculum',
    gradeLevel: 'Grade 7',
    section: 'Daisy',
    classNo: '05',
    subjects: [
      { name: 'Filipino', t1: 90, t2: 91, t3: 92 },
      { name: 'English', t1: 89, t2: 90, t3: 91 },
      { name: 'Mathematics', t1: 88, t2: 89, t3: 90 },
      { name: 'Science', t1: 90, t2: 91, t3: 92 },
      { name: 'Araling Panlipunan', t1: 91, t2: 92, t3: 93 },
      { name: 'Edukasyon sa Pagpapakatao (EsP)', t1: 92, t2: 93, t3: 94 },
      {
        name: 'Technology and Livelihood Education (TLE)',
        t1: 90,
        t2: 91,
        t3: 92,
      },
      { name: 'MAPEH', t1: 91, t2: 92, t3: 93 },
    ],
    backPage: createDefaultBackPage('RICHARD R. RAQUEÑO'),
  },
  {
    id: '223456789014',
    name: 'SANTOS, PEDRO',
    lrn: '223456789014',
    password: 'pedro123',
    curriculum: 'Senior High School',
    gradeLevel: 'Grade 11',
    section: 'Pythagoras',
    classNo: '14',
    subjects: [
      {
        name: 'Effective Communication / Mabisang Komunikasyon',
        t1: 89,
        t2: 90,
        t3: 91,
      },
      { name: 'General Mathematics', t1: 91, t2: 92, t3: 93 },
      { name: 'General Science', t1: 90, t2: 91, t3: 92 },
      { name: 'Life and Career Skills', t1: 92, t2: 93, t3: 94 },
      {
        name: 'Pag-aaral sa Kasaysayan at Lipunang Pilipino',
        t1: 89,
        t2: 90,
        t3: 91,
      },
      { name: 'Elective / Specialized Subject 1', t1: 91, t2: 92, t3: 93 },
      { name: 'Elective / Specialized Subject 2', t1: 90, t2: 91, t3: 92 },
    ],
    backPage: createDefaultBackPage('RICHARD R. RAQUEÑO'),
  },
];

function getDefaultStudentPassword(lrnVal) {
  const digits = String(lrnVal || '').replace(/\D/g, '');
  const suffix = digits.slice(-4) || '1234';
  return `sf9_${suffix}`;
}

function normalizeStudent(st) {
  const base = createDefaultBackPage('RICHARD R. RAQUEÑO');
  const bp =
    st && typeof st.backPage === 'object' && st.backPage !== null
      ? st.backPage
      : {};
  const att =
    bp && typeof bp.attendance === 'object' && bp.attendance !== null
      ? bp.attendance
      : {};
  const cleanLrn = String(st?.lrn || st?.id || '');

  return {
    ...st,
    id: cleanLrn,
    lrn: cleanLrn,
    password:
      typeof st?.password === 'string' && st.password.trim() !== ''
        ? st.password
        : getDefaultStudentPassword(cleanLrn),
    subjects: Array.isArray(st?.subjects) ? st.subjects : [],
    backPage: {
      attendance: {
        classDays: { ...base.attendance.classDays, ...(att.classDays || {}) },
        daysPresent: {
          ...base.attendance.daysPresent,
          ...(att.daysPresent || {}),
        },
        daysAbsent: {
          ...base.attendance.daysAbsent,
          ...(att.daysAbsent || {}),
        },
      },
      comments: { ...base.comments, ...(bp.comments || {}) },
      parentSignatures: {
        ...base.parentSignatures,
        ...(bp.parentSignatures || {}),
      },
      transfer: { ...base.transfer, ...(bp.transfer || {}) },
    },
  };
}

function computeFinalGrade(s) {
  return Math.round(
    (Number(s?.t1 || 0) + Number(s?.t2 || 0) + Number(s?.t3 || 0)) / 3
  );
}

function computeGeneralAverage(subjectsList) {
  if (!Array.isArray(subjectsList) || subjectsList.length === 0) return '0.00';
  const sum = subjectsList.reduce(
    (acc, sub) => acc + computeFinalGrade(sub),
    0
  );
  return (sum / subjectsList.length).toFixed(2);
}

function slugSubject(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function escapeCsvCell(val) {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function triggerCsvDownload(csvContent, fileName) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function sumMonthMap(monthMap) {
  if (!monthMap || typeof monthMap !== 'object') return '';
  let hasAnyValue = false;
  let total = 0;
  for (let i = 0; i < MONTHS.length; i += 1) {
    const raw = monthMap[MONTHS[i]];
    if (raw !== '' && raw !== undefined && raw !== null) {
      const num = Number(raw);
      if (!Number.isNaN(num)) {
        hasAnyValue = true;
        total += num;
      }
    }
  }
  return hasAnyValue ? total : '';
}

function buildReportCardCsvForStudent(rawStudent, curriculumName) {
  const st = normalizeStudent(rawStudent);
  const sectionSubjects = CURRICULUM_DATA[curriculumName].defaultSubjects;
  const rows = [];

  const addRow = (cells) => {
    rows.push(cells.map(escapeCsvCell).join(','));
  };

  addRow([
    "WEST TABACAL REGION NATIONAL HIGH SCHOOL - LEARNER'S REPORT CARD (SF9)",
  ]);
  addRow([
    'Student Name',
    st.name,
    'LRN',
    st.lrn,
    'Class No.',
    st.classNo,
    'Password',
    st.password,
  ]);
  addRow([
    'Curriculum',
    st.curriculum,
    'Grade Level',
    st.gradeLevel,
    'Section',
    st.section,
    '',
    '',
  ]);
  addRow([]);

  addRow(["FRONT PAGE - LEARNER'S PERFORMANCE REPORT"]);
  addRow(['Subjects', 'Term 1', 'Term 2', 'Term 3', 'Final Grade', 'Remarks']);

  sectionSubjects.forEach((subName) => {
    const found = st.subjects.find((item) => item.name === subName) || {
      name: subName,
      t1: 85,
      t2: 85,
      t3: 85,
    };
    const finalGrade = computeFinalGrade(found);
    addRow([
      subName,
      found.t1,
      found.t2,
      found.t3,
      finalGrade,
      finalGrade >= 75 ? 'Passed' : 'Failed',
    ]);
  });

  const genAvg = computeGeneralAverage(st.subjects);
  addRow([
    'General Average',
    '',
    '',
    '',
    genAvg,
    Number(genAvg) >= 75 ? 'Passed' : 'Failed',
  ]);
  addRow([]);

  addRow(['BACK PAGE - ATTENDANCE RECORD']);
  addRow(['Month', ...MONTHS, 'Total']);

  const attRows = [
    { key: 'classDays', label: 'No. of Class Days' },
    { key: 'daysPresent', label: 'No. of Days Present' },
    { key: 'daysAbsent', label: 'No. of Days Absent' },
  ];

  attRows.forEach((row) => {
    const mapObj = st.backPage.attendance[row.key] || {};
    addRow([
      row.label,
      ...MONTHS.map((m) => mapObj[m] ?? ''),
      sumMonthMap(mapObj),
    ]);
  });
  addRow([]);

  addRow(["BACK PAGE - TEACHER'S COMMENTS/REMARKS"]);
  addRow(['Term', 'Comments / Remarks']);
  addRow(['Term 1', st.backPage.comments.term1 || '']);
  addRow(['Term 2', st.backPage.comments.term2 || '']);
  addRow(['Term 3', st.backPage.comments.term3 || '']);
  addRow([]);

  addRow(["BACK PAGE - PARENTS/GUARDIAN'S SIGNATURE"]);
  addRow(['Term', 'Signature / Guardian Name']);
  addRow(['Term 1', st.backPage.parentSignatures.term1 || '']);
  addRow(['Term 2', st.backPage.parentSignatures.term2 || '']);
  addRow(['Term 3', st.backPage.parentSignatures.term3 || '']);
  addRow([]);

  addRow(['BACK PAGE - CERTIFICATE OF TRANSFER']);
  addRow(['Admitted to Grade', st.backPage.transfer.admittedToGrade || '']);
  addRow([
    'Eligible for Admission to Grade',
    st.backPage.transfer.eligibleForGrade || '',
  ]);
  addRow(['School Head', st.backPage.transfer.schoolHeadName || '']);
  addRow(['Adviser', st.backPage.transfer.adviserName || '']);
  addRow([]);
  addRow(['BACK PAGE - CANCELLATION OF ELIGIBILITY TO TRANSFER']);
  addRow(['Admitted in', st.backPage.transfer.admittedIn || '']);
  addRow(['Date', st.backPage.transfer.cancellationDate || '']);

  return rows.join('\n');
}

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('wtrnhs_sf9_students_pwd_v1');
      const parsed = saved ? JSON.parse(saved) : INITIAL_STUDENTS;
      return Array.isArray(parsed)
        ? parsed.map(normalizeStudent)
        : INITIAL_STUDENTS.map(normalizeStudent);
    } catch {
      return INITIAL_STUDENTS.map(normalizeStudent);
    }
  });

  const [cloudStatus, setCloudStatus] = useState('Local Cache Ready');
  const [staffEmailUser, setStaffEmailUser] = useState('');

  const firebaseServicesRef = useRef({
    auth: null,
    db: null,
    firestoreMod: null,
    authMod: null,
    ready: false,
  });
  const pendingCloudQueueRef = useRef(new Map());
  const cloudFlushTimerRef = useRef(null);

  const flushCloudQueueNow = useCallback(async () => {
    if (cloudFlushTimerRef.current) {
      clearTimeout(cloudFlushTimerRef.current);
      cloudFlushTimerRef.current = null;
    }

    const { db, firestoreMod, ready } = firebaseServicesRef.current;
    if (!ready || !db || !firestoreMod || pendingCloudQueueRef.current.size === 0) {
      return;
    }

    const records = Array.from(pendingCloudQueueRef.current.values());
    pendingCloudQueueRef.current.clear();

    try {
      const { doc, setDoc, writeBatch } = firestoreMod;
      if (records.length === 1) {
        const norm = records[0];
        if (norm.lrn) {
          await setDoc(doc(db, 'students', norm.lrn), norm, { merge: true });
        }
      } else {
        const batch = writeBatch(db);
        records.forEach((norm) => {
          if (norm.lrn) {
            batch.set(doc(db, 'students', norm.lrn), norm, { merge: true });
          }
        });
        await batch.commit();
      }
      setCloudStatus(`Firestore Synced (${records.length} updated)`);
    } catch (err) {
      console.warn('Firestore save warning:', err);
    }
  }, []);

  const scheduleCloudSave = useCallback(
    (studentOrList, immediate = false) => {
      const list = Array.isArray(studentOrList)
        ? studentOrList
        : [studentOrList];
      list.forEach((st) => {
        if (!st) return;
        const norm = normalizeStudent(st);
        if (norm.lrn) {
          pendingCloudQueueRef.current.set(norm.lrn, norm);
        }
      });

      if (immediate) {
        flushCloudQueueNow();
        return;
      }

      if (cloudFlushTimerRef.current) {
        clearTimeout(cloudFlushTimerRef.current);
      }
      cloudFlushTimerRef.current = setTimeout(() => {
        flushCloudQueueNow();
      }, 450);
    },
    [flushCloudQueueNow]
  );

  // Persist locally on changes
  useEffect(() => {
    try {
      localStorage.setItem(
        'wtrnhs_sf9_students_pwd_v1',
        JSON.stringify(students)
      );
    } catch {
      // ignore storage errors
    }
  }, [students]);

  // Optional dynamic Firebase connection if ./firebase exists in project
  useEffect(() => {
    let active = true;
    let unsubSnapshot = null;
    let unsubAuth = null;

    (async () => {
      try {
        const fbModule = await import('./firebase');
        const firestoreMod = await import('firebase/firestore');
        const authMod = await import('firebase/auth');

        if (!active || !fbModule?.db) return;

        firebaseServicesRef.current = {
          auth: fbModule.auth || null,
          db: fbModule.db,
          firestoreMod,
          authMod,
          ready: true,
        };

        if (fbModule.auth && authMod?.onAuthStateChanged) {
          unsubAuth = authMod.onAuthStateChanged(fbModule.auth, (user) => {
            if (active) setStaffEmailUser(user?.email || '');
          });
        }

        const { collection, onSnapshot } = firestoreMod;
        const colRef = collection(fbModule.db, 'students');
        let seededOnce = false;

        setCloudStatus('Connecting to Firestore...');
        unsubSnapshot = onSnapshot(
          colRef,
          (snapshot) => {
            if (!active) return;
            if (snapshot.empty && !seededOnce) {
              seededOnce = true;
              scheduleCloudSave(INITIAL_STUDENTS, true);
              setCloudStatus('Firestore Connected (Seeded)');
              return;
            }
            if (!snapshot.empty) {
              const cloudList = snapshot.docs.map((d) =>
                normalizeStudent({ id: d.id, ...d.data() })
              );
              setStudents(cloudList);
              setCloudStatus(`Firestore Synced (${cloudList.length} records)`);
            } else {
              setCloudStatus('Firestore Connected');
            }
          },
          (err) => {
            if (!active) return;
            console.warn('Firestore listener fallback:', err);
            setCloudStatus('Local Cache Mode');
          }
        );
      } catch {
        if (active) {
          setCloudStatus('Local Cache Mode (No ./firebase file)');
        }
      }
    })();

    return () => {
      active = false;
      if (cloudFlushTimerRef.current) clearTimeout(cloudFlushTimerRef.current);
      if (typeof unsubSnapshot === 'function') unsubSnapshot();
      if (typeof unsubAuth === 'function') unsubAuth();
    };
  }, [scheduleCloudSave]);

  const [page, setPage] = useState('login');
  const [role, setRole] = useState('student');
  const [loggedInStudent, setLoggedInStudent] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sf9Page, setSf9Page] = useState('front');
  const [encoderSubTab, setEncoderSubTab] = useState('grades');
  const [zoom, setZoom] = useState(100);

  // LOGIN FORM STATES
  const [curriculum, setCurriculum] = useState('Special Program in the Arts');
  const [gradeLevel, setGradeLevel] = useState('Grade 8');
  const [section, setSection] = useState('Canseco');
  const [studentName, setStudentName] = useState('DELA CRUZ, JUAN');
  const [lrn, setLrn] = useState('123456789012');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // STAFF AUTH STATES
  const [staffAuthMode, setStaffAuthMode] = useState('adviser');
  const [staffEmailInput, setStaffEmailInput] = useState('');
  const [staffSecretInput, setStaffSecretInput] = useState('');
  const [staffAuthError, setStaffAuthError] = useState('');
  const [staffAuthLoading, setStaffAuthLoading] = useState(false);

  // ADVISER / ADMIN ENCODER STATES
  const [encCurriculum, setEncCurriculum] = useState(
    'Special Program in the Arts'
  );
  const [encGrade, setEncGrade] = useState('Grade 8');
  const [encSection, setEncSection] = useState('Canseco');
  const [selectedStudentLrn, setSelectedStudentLrn] = useState('123456789012');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentLrn, setNewStudentLrn] = useState('');
  const [newStudentPassword, setNewStudentPassword] = useState('');
  const [newClassNo, setNewClassNo] = useState('01');
  const [saveMessage, setSaveMessage] = useState('');

  const studentByLrnMap = useMemo(() => {
    const map = new Map();
    students.forEach((s) => {
      if (s?.lrn) map.set(s.lrn, s);
    });
    return map;
  }, [students]);

  const availableSections = useMemo(
    () =>
      INITIAL_SECTIONS[`${curriculum}|${gradeLevel}`] || ['Section A'],
    [curriculum, gradeLevel]
  );

  const handleCurriculumChange = (nextCurr) => {
    setCurriculum(nextCurr);
    const firstGrade = CURRICULUM_DATA[nextCurr].grades[0];
    setGradeLevel(firstGrade);
    const secs = INITIAL_SECTIONS[`${nextCurr}|${firstGrade}`] || ['Section A'];
    setSection(secs[0]);
    setLoginError('');
  };

  const handleGradeChange = (nextGrade) => {
    setGradeLevel(nextGrade);
    const secs = INITIAL_SECTIONS[`${curriculum}|${nextGrade}`] || [
      'Section A',
    ];
    setSection(secs[0]);
    setLoginError('');
  };

  const handleStudentLogin = (e) => {
    e.preventDefault();
    const cleanName = studentName.trim().toUpperCase();
    const cleanLrn = lrn.trim();
    const cleanPassword = password;

    if (!cleanName || !cleanLrn) {
      setLoginError('Pakilagay ang Student Name at LRN.');
      return;
    }

    if (!cleanPassword) {
      setLoginError('Pakilagay ang Password ng iyong learner account.');
      return;
    }

    const candidate = studentByLrnMap.get(cleanLrn);
    const found =
      candidate &&
      candidate.name.toUpperCase() === cleanName &&
      candidate.curriculum === curriculum &&
      candidate.gradeLevel === gradeLevel &&
      candidate.section === section &&
      normalizeStudent(candidate).password === cleanPassword
        ? candidate
        : null;

    if (!found) {
      setLoginError(
        'Hindi tugma ang Student Name, LRN, Password, Curriculum, Grade Level, o Section sa opisyal na record. Sariling account mo lang ang maaaring buksan.'
      );
      return;
    }

    setLoginError('');
    setRole('student');
    setLoggedInStudent(found);
    setActiveTab('dashboard');
    setPage('dashboard');
  };

  const handleStaffAuthSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = staffEmailInput.trim();
    const trimmed = staffSecretInput.trim();

    if (!cleanEmail) {
      setStaffAuthError('Pakilagay ang email account ng Admin o Adviser.');
      return;
    }

    setStaffAuthLoading(true);
    setStaffAuthError('');

    try {
      const { auth, authMod, ready } = firebaseServicesRef.current;
      if (ready && auth && authMod?.signInWithEmailAndPassword) {
        const cred = await authMod.signInWithEmailAndPassword(
          auth,
          cleanEmail,
          trimmed
        );
        const signedInEmail = (cred.user?.email || cleanEmail).toLowerCase();
        const detectedRole =
          staffAuthMode === 'admin' || signedInEmail.includes('admin')
            ? 'admin'
            : 'adviser';

        setStaffSecretInput('');
        setRole(detectedRole);
        setLoggedInStudent(null);
        setActiveTab('encoder');
        setPage('encoder');
        return;
      }
      throw new Error('Fallback auth');
    } catch {
      const fallbackMatched =
        staffAuthMode === 'admin'
          ? trimmed === ADMIN_PASSWORD
          : trimmed === ADVISER_PIN;

      if (fallbackMatched) {
        setStaffSecretInput('');
        setRole(staffAuthMode === 'admin' ? 'admin' : 'adviser');
        setLoggedInStudent(null);
        setActiveTab('encoder');
        setPage('encoder');
      } else {
        setStaffAuthError(
          staffAuthMode === 'admin'
            ? 'Hindi tugma ang Admin email/password. Subukan muli.'
            : 'Hindi tugma ang Adviser email/password. Subukan muli.'
        );
      }
    } finally {
      setStaffAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await flushCloudQueueNow();
    try {
      const { auth, authMod, ready } = firebaseServicesRef.current;
      if (ready && auth && authMod?.signOut) {
        await authMod.signOut(auth);
      }
    } catch {
      // ignore signout error
    }
    setLoggedInStudent(null);
    setRole('student');
    setPassword('');
    setStaffSecretInput('');
    setStaffAuthError('');
    setLoginError('');
    setSf9Page('front');
    setPage('login');
  };

  const rawStudent =
    role === 'student' && loggedInStudent
      ? studentByLrnMap.get(loggedInStudent.lrn) || loggedInStudent
      : null;

  const activeStudent = useMemo(
    () => (rawStudent ? normalizeStudent(rawStudent) : null),
    [rawStudent]
  );
  const subjects = activeStudent ? activeStudent.subjects : [];
  const generalAverage = useMemo(
    () => computeGeneralAverage(subjects),
    [subjects]
  );

  const isStaff = role === 'adviser' || role === 'admin';

  // ENCODER HELPERS
  const encAvailableSections = useMemo(
    () =>
      INITIAL_SECTIONS[`${encCurriculum}|${encGrade}`] || ['Section A'],
    [encCurriculum, encGrade]
  );

  const studentsInEncSection = useMemo(
    () =>
      students.filter(
        (s) =>
          s.curriculum === encCurriculum &&
          s.gradeLevel === encGrade &&
          s.section === encSection
      ),
    [students, encCurriculum, encGrade, encSection]
  );

  // Keep selectedStudentLrn valid when section/grade/curriculum changes
  useEffect(() => {
    if (studentsInEncSection.length === 0) return;
    const stillExists = studentsInEncSection.some(
      (s) => s.lrn === selectedStudentLrn
    );
    if (!stillExists) {
      setSelectedStudentLrn(studentsInEncSection[0].lrn);
    }
  }, [studentsInEncSection, selectedStudentLrn]);

  const rawEditingStudent =
    studentsInEncSection.find((s) => s.lrn === selectedStudentLrn) ||
    studentsInEncSection[0];

  const editingStudent = useMemo(
    () => (rawEditingStudent ? normalizeStudent(rawEditingStudent) : null),
    [rawEditingStudent]
  );

  const handleAddStudent = (e) => {
    e.preventDefault();
    const cleanName = newStudentName.trim().toUpperCase();
    const cleanLrn = newStudentLrn.trim();
    if (!cleanName || !cleanLrn) return;

    if (studentByLrnMap.has(cleanLrn)) {
      setSaveMessage('May student na may parehong LRN.');
      return;
    }

    const assignedPassword =
      newStudentPassword.trim() || getDefaultStudentPassword(cleanLrn);

    const created = normalizeStudent({
      id: cleanLrn,
      name: cleanName,
      lrn: cleanLrn,
      password: assignedPassword,
      curriculum: encCurriculum,
      gradeLevel: encGrade,
      section: encSection,
      classNo: newClassNo.trim() || '01',
      subjects: CURRICULUM_DATA[encCurriculum].defaultSubjects.map((sub) => ({
        name: sub,
        t1: 85,
        t2: 85,
        t3: 85,
      })),
      backPage: createDefaultBackPage('RICHARD R. RAQUEÑO'),
    });

    setStudents((prev) => [...prev, created]);
    scheduleCloudSave(created, true);
    setSelectedStudentLrn(cleanLrn);
    setNewStudentName('');
    setNewStudentLrn('');
    setNewStudentPassword('');
    setSaveMessage(
      `Naidagdag na si ${cleanName} sa ${encGrade} - ${encSection} (Password: ${assignedPassword}).`
    );
    setTimeout(() => setSaveMessage(''), 4500);
  };

  const handleStudentPasswordChange = (studentLrn, nextPassword) => {
    let updatedRecord = null;
    setStudents((prev) =>
      prev.map((st) => {
        if (st.lrn !== studentLrn) return st;
        updatedRecord = normalizeStudent({ ...st, password: nextPassword });
        return updatedRecord;
      })
    );
    if (updatedRecord) scheduleCloudSave(updatedRecord, false);
  };

  const handleGradeCellChange = (studentLrn, subjectIndex, termKey, value) => {
    const numVal =
      value === '' ? '' : Math.max(0, Math.min(100, Number(value)));
    let updatedRecord = null;
    setStudents((prev) =>
      prev.map((st) => {
        if (st.lrn !== studentLrn) return st;
        const updatedSubjects = st.subjects.map((sub, idx) =>
          idx === subjectIndex ? { ...sub, [termKey]: numVal } : sub
        );
        updatedRecord = normalizeStudent({ ...st, subjects: updatedSubjects });
        return updatedRecord;
      })
    );
    if (updatedRecord) scheduleCloudSave(updatedRecord, false);
  };

  const handleAttendanceChange = (studentLrn, rowKey, monthKey, value) => {
    const cleanVal =
      value === '' ? '' : Math.max(0, Math.min(31, Number(value)));
    let updatedRecord = null;
    setStudents((prev) =>
      prev.map((st) => {
        if (st.lrn !== studentLrn) return st;
        const norm = normalizeStudent(st);
        updatedRecord = {
          ...norm,
          backPage: {
            ...norm.backPage,
            attendance: {
              ...norm.backPage.attendance,
              [rowKey]: {
                ...norm.backPage.attendance[rowKey],
                [monthKey]: cleanVal,
              },
            },
          },
        };
        return updatedRecord;
      })
    );
    if (updatedRecord) scheduleCloudSave(updatedRecord, false);
  };

  const handleBackPageFieldChange = (
    studentLrn,
    sectionKey,
    fieldKey,
    value
  ) => {
    let updatedRecord = null;
    setStudents((prev) =>
      prev.map((st) => {
        if (st.lrn !== studentLrn) return st;
        const norm = normalizeStudent(st);
        updatedRecord = {
          ...norm,
          backPage: {
            ...norm.backPage,
            [sectionKey]: {
              ...norm.backPage[sectionKey],
              [fieldKey]: value,
            },
          },
        };
        return updatedRecord;
      })
    );
    if (updatedRecord) scheduleCloudSave(updatedRecord, false);
  };

  const handleDownloadCsvTemplate = () => {
    const targetStudent =
      editingStudent ||
      normalizeStudent({
        name: 'RAMOS, ELENA',
        lrn: '103456789101',
        password: 'elena123',
        curriculum: encCurriculum,
        gradeLevel: encGrade,
        section: encSection,
        classNo: '02',
        subjects: CURRICULUM_DATA[encCurriculum].defaultSubjects.map((sub) => ({
          name: sub,
          t1: 90,
          t2: 91,
          t3: 92,
        })),
        backPage: createDefaultBackPage('RICHARD R. RAQUEÑO'),
      });

    const csvContent = buildReportCardCsvForStudent(
      targetStudent,
      encCurriculum
    );
    const safeName = targetStudent.name
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_|_$/g, '')
      .toLowerCase();
    const fileName = `${encGrade}_${encSection}_${safeName}_sf9_template.csv`
      .replace(/\s+/g, '_')
      .toLowerCase();

    triggerCsvDownload(csvContent, fileName);
    setSaveMessage(
      `Na-download ang Report Card CSV template ni ${targetStudent.name} (${encGrade} - ${encSection}).`
    );
    setTimeout(() => setSaveMessage(''), 3500);
  };

  const handleExportSectionCsv = () => {
    if (studentsInEncSection.length === 0) {
      setSaveMessage(
        `Walang naka-encode na student sa ${encGrade} - ${encSection} para i-export.`
      );
      setTimeout(() => setSaveMessage(''), 3500);
      return;
    }

    const combinedCsv = studentsInEncSection
      .map((st) => buildReportCardCsvForStudent(st, encCurriculum))
      .join('\n\n==================================================\n\n');

    const safeFileName = `${encGrade}_${encSection}_ReportCard_SF9_Export.csv`
      .replace(/\s+/g, '_')
      .toLowerCase();
    triggerCsvDownload(combinedCsv, safeFileName);
    setSaveMessage(
      `Na-export na ang ${studentsInEncSection.length} Report Card record(s) ng ${encGrade} - ${encSection}.`
    );
    setTimeout(() => setSaveMessage(''), 3500);
  };

  const handleCsvUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = String(event.target?.result || '');
      const lines = text.split(/\r?\n/).map((l) => l.trim());
      const nonEmptyLines = lines.filter(Boolean);

      if (nonEmptyLines.length < 2) {
        setSaveMessage(
          'Walang laman o kulang ang rows sa na-upload na CSV file.'
        );
        return;
      }

      const defaultSubs = CURRICULUM_DATA[encCurriculum].defaultSubjects;
      const isReportCardFormat = text.includes(
        "FRONT PAGE - LEARNER'S PERFORMANCE REPORT"
      );

      if (isReportCardFormat) {
        const grid = lines.map(parseCsvLine);
        let parsedName = '';
        let parsedLrn = '';
        let parsedClassNo = '01';
        let parsedPassword = '';

        const gradeMap = {};
        const attendanceMap = {
          classDays: {},
          daysPresent: {},
          daysAbsent: {},
        };
        const commentsMap = { term1: '', term2: '', term3: '' };
        const sigMap = { term1: '', term2: '', term3: '' };
        const transferMap = {
          admittedToGrade: '',
          eligibleForGrade: '',
          schoolHeadName: '',
          adviserName: 'RICHARD R. RAQUEÑO',
          admittedIn: '',
          cancellationDate: '',
        };

        let mode = '';

        for (let r = 0; r < grid.length; r += 1) {
          const row = grid[r];
          const c0 = (row[0] || '').trim();

          if (!c0) continue;

          if (c0 === 'Student Name') {
            parsedName = (row[1] || '').trim().toUpperCase();
            if (row[2] === 'LRN') parsedLrn = (row[3] || '').trim();
            if (row[4] === 'Class No.') parsedClassNo = (row[5] || '01').trim();
            if (row[6] === 'Password') parsedPassword = (row[7] || '').trim();
            continue;
          }

          if (c0.startsWith('FRONT PAGE')) {
            mode = 'grades';
            continue;
          }
          if (c0.startsWith('BACK PAGE - ATTENDANCE')) {
            mode = 'attendance';
            continue;
          }
          if (c0.startsWith("BACK PAGE - TEACHER'S COMMENTS")) {
            mode = 'comments';
            continue;
          }
          if (c0.startsWith("BACK PAGE - PARENTS/GUARDIAN'S SIGNATURE")) {
            mode = 'signatures';
            continue;
          }
          if (c0.startsWith('BACK PAGE - CERTIFICATE OF TRANSFER')) {
            mode = 'transfer';
            continue;
          }
          if (c0.startsWith('BACK PAGE - CANCELLATION')) {
            mode = 'cancellation';
            continue;
          }

          if (mode === 'grades') {
            if (c0 === 'Subjects' || c0 === 'General Average') continue;
            const matchedSub = defaultSubs.find(
              (s) => s.toLowerCase() === c0.toLowerCase()
            );
            if (matchedSub) {
              const toNum = (val, fb) => {
                if (val === '' || val === undefined) return fb;
                const n = Number(val);
                return Number.isNaN(n) ? fb : Math.max(0, Math.min(100, n));
              };
              gradeMap[matchedSub] = {
                name: matchedSub,
                t1: toNum(row[1], 85),
                t2: toNum(row[2], 85),
                t3: toNum(row[3], 85),
              };
            }
          } else if (mode === 'attendance') {
            if (c0 === 'Month') continue;
            const attKey =
              c0 === 'No. of Class Days'
                ? 'classDays'
                : c0 === 'No. of Days Present'
                ? 'daysPresent'
                : c0 === 'No. of Days Absent'
                ? 'daysAbsent'
                : null;
            if (attKey) {
              MONTHS.forEach((m, idx) => {
                const rawM = row[idx + 1];
                if (rawM !== '' && rawM !== undefined) {
                  const numM = Number(rawM);
                  attendanceMap[attKey][m] = Number.isNaN(numM)
                    ? ''
                    : Math.max(0, Math.min(31, numM));
                }
              });
            }
          } else if (mode === 'comments') {
            if (c0 === 'Term') continue;
            if (c0 === 'Term 1') commentsMap.term1 = row[1] || '';
            if (c0 === 'Term 2') commentsMap.term2 = row[1] || '';
            if (c0 === 'Term 3') commentsMap.term3 = row[1] || '';
          } else if (mode === 'signatures') {
            if (c0 === 'Term') continue;
            if (c0 === 'Term 1') sigMap.term1 = row[1] || '';
            if (c0 === 'Term 2') sigMap.term2 = row[1] || '';
            if (c0 === 'Term 3') sigMap.term3 = row[1] || '';
          } else if (mode === 'transfer') {
            if (c0 === 'Admitted to Grade')
              transferMap.admittedToGrade = row[1] || '';
            if (c0 === 'Eligible for Admission to Grade')
              transferMap.eligibleForGrade = row[1] || '';
            if (c0 === 'School Head') transferMap.schoolHeadName = row[1] || '';
            if (c0 === 'Adviser')
              transferMap.adviserName = row[1] || 'RICHARD R. RAQUEÑO';
          } else if (mode === 'cancellation') {
            if (c0 === 'Admitted in') transferMap.admittedIn = row[1] || '';
            if (c0 === 'Date') transferMap.cancellationDate = row[1] || '';
          }
        }

        if (!parsedLrn || !parsedName) {
          setSaveMessage(
            'Hindi nakita ang Student Name o LRN sa Report Card CSV.'
          );
          e.target.value = '';
          return;
        }

        const builtSubjects = defaultSubs.map(
          (subName) =>
            gradeMap[subName] || { name: subName, t1: 85, t2: 85, t3: 85 }
        );

        const existingStudent = studentByLrnMap.get(parsedLrn);
        const updatedRecord = normalizeStudent({
          id: parsedLrn,
          name: parsedName,
          lrn: parsedLrn,
          password:
            parsedPassword ||
            (existingStudent
              ? existingStudent.password
              : getDefaultStudentPassword(parsedLrn)),
          curriculum: encCurriculum,
          gradeLevel: encGrade,
          section: encSection,
          classNo: parsedClassNo,
          subjects: builtSubjects,
          backPage: {
            attendance: attendanceMap,
            comments: commentsMap,
            parentSignatures: sigMap,
            transfer: transferMap,
          },
        });

        setStudents((prev) => {
          const nextList = prev.map(normalizeStudent);
          const idx = nextList.findIndex((s) => s.lrn === parsedLrn);
          if (idx !== -1) {
            nextList[idx] = updatedRecord;
          } else {
            nextList.push(updatedRecord);
          }
          return nextList;
        });

        scheduleCloudSave(updatedRecord, true);
        setSelectedStudentLrn(parsedLrn);
        setSaveMessage(
          existingStudent
            ? `Na-update ang Report Card ni ${parsedName} (${encGrade} - ${encSection}).`
            : `Naidagdag ang Report Card ni ${parsedName} (${encGrade} - ${encSection}).`
        );
        setTimeout(() => setSaveMessage(''), 4500);
        e.target.value = '';
        return;
      }

      // FALLBACK FOR FLAT / ROW CSV
      const headers = parseCsvLine(nonEmptyLines[0]).map((h) =>
        h.toLowerCase()
      );
      const lrnIdx = headers.indexOf('lrn');
      const nameIdx = headers.indexOf('name');
      const classNoIdx = headers.indexOf('classno');
      const passwordIdx = headers.indexOf('password');

      if (lrnIdx === -1 || nameIdx === -1) {
        setSaveMessage(
          "Kailangang may 'lrn' at 'name' columns o Report Card format ang CSV."
        );
        return;
      }

      let updatedCount = 0;
      let addedCount = 0;
      const touchedRecords = [];

      setStudents((prev) => {
        const nextList = prev.map(normalizeStudent);

        for (let i = 1; i < nonEmptyLines.length; i += 1) {
          const cols = parseCsvLine(nonEmptyLines[i]);
          const rowLrn = (cols[lrnIdx] || '').trim();
          const rowName = (cols[nameIdx] || '').trim().toUpperCase();
          const rowClassNo =
            classNoIdx !== -1 && cols[classNoIdx]
              ? cols[classNoIdx].trim()
              : String(i).padStart(2, '0');
          const rowPassword =
            passwordIdx !== -1 && cols[passwordIdx]
              ? cols[passwordIdx].trim()
              : '';

          if (!rowLrn || !rowName) continue;

          const parsedSubjects = defaultSubs.map((subName) => {
            const slug = slugSubject(subName);
            const t1Col = headers.indexOf(`${slug}_t1`);
            const t2Col = headers.indexOf(`${slug}_t2`);
            const t3Col = headers.indexOf(`${slug}_t3`);

            const parseGrade = (colIdx, fallback) => {
              if (colIdx === -1) return fallback;
              const raw = cols[colIdx];
              if (raw === undefined || raw === '') return fallback;
              const num = Number(raw);
              return Number.isNaN(num)
                ? fallback
                : Math.max(0, Math.min(100, num));
            };

            return {
              name: subName,
              t1: parseGrade(t1Col, 85),
              t2: parseGrade(t2Col, 85),
              t3: parseGrade(t3Col, 85),
            };
          });

          const existingIdx = nextList.findIndex((s) => s.lrn === rowLrn);
          if (existingIdx !== -1) {
            const currentSt = nextList[existingIdx];
            const merged = normalizeStudent({
              ...currentSt,
              name: rowName,
              password: rowPassword || currentSt.password,
              curriculum: encCurriculum,
              gradeLevel: encGrade,
              section: encSection,
              classNo: rowClassNo,
              subjects: parsedSubjects,
            });
            nextList[existingIdx] = merged;
            touchedRecords.push(merged);
            updatedCount += 1;
          } else {
            const createdSt = normalizeStudent({
              id: rowLrn,
              name: rowName,
              lrn: rowLrn,
              password: rowPassword || getDefaultStudentPassword(rowLrn),
              curriculum: encCurriculum,
              gradeLevel: encGrade,
              section: encSection,
              classNo: rowClassNo,
              subjects: parsedSubjects,
              backPage: createDefaultBackPage('RICHARD R. RAQUEÑO'),
            });
            nextList.push(createdSt);
            touchedRecords.push(createdSt);
            addedCount += 1;
          }
        }

        return nextList;
      });

      if (touchedRecords.length > 0) {
        scheduleCloudSave(touchedRecords, true);
      }

      setSaveMessage(
        `CSV imported para sa ${encGrade} - ${encSection}: ${addedCount} bagong student, ${updatedCount} na-update.`
      );
      setTimeout(() => setSaveMessage(''), 4500);
      e.target.value = '';
    };

    reader.readAsText(file);
  };

  const renderSf9BackPage = (studentObj) => {
    try {
      const bp = normalizeStudent(studentObj).backPage;
      const totalClassDays = sumMonthMap(bp.attendance.classDays);
      const totalPresent = sumMonthMap(bp.attendance.daysPresent);
      const totalAbsent = sumMonthMap(bp.attendance.daysAbsent);

      return (
        <div style={{ color: '#111827', fontSize: '10.5px', lineHeight: 1.35 }}>
          <div
            style={{
              textAlign: 'center',
              fontWeight: '800',
              fontSize: '11px',
              letterSpacing: '0.4px',
              marginBottom: '6px',
            }}
          >
            ATTENDANCE RECORD
          </div>

          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '9.5px',
              marginBottom: '14px',
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    border: '1px solid #1f2937',
                    padding: '4px 6px',
                    width: '84px',
                    fontWeight: '700',
                  }}
                >
                  Month
                </th>
                {MONTHS.map((m) => (
                  <th
                    key={m}
                    style={{
                      border: '1px solid #1f2937',
                      padding: '3px 2px',
                      fontWeight: '600',
                    }}
                  >
                    {m}
                  </th>
                ))}
                <th
                  style={{
                    border: '1px solid #1f2937',
                    padding: '4px 4px',
                    width: '40px',
                    fontWeight: '700',
                  }}
                >
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  style={{
                    border: '1px solid #1f2937',
                    padding: '4px 5px',
                    fontWeight: '600',
                  }}
                >
                  No. of Class Days
                </td>
                {MONTHS.map((m) => (
                  <td
                    key={m}
                    style={{
                      border: '1px solid #1f2937',
                      padding: '4px 2px',
                      textAlign: 'center',
                    }}
                  >
                    {bp.attendance.classDays[m]}
                  </td>
                ))}
                <td
                  style={{
                    border: '1px solid #1f2937',
                    padding: '4px 2px',
                    textAlign: 'center',
                    fontWeight: '700',
                  }}
                >
                  {totalClassDays}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    border: '1px solid #1f2937',
                    padding: '4px 5px',
                    fontWeight: '600',
                  }}
                >
                  No. of Days Present
                </td>
                {MONTHS.map((m) => (
                  <td
                    key={m}
                    style={{
                      border: '1px solid #1f2937',
                      padding: '4px 2px',
                      textAlign: 'center',
                    }}
                  >
                    {bp.attendance.daysPresent[m]}
                  </td>
                ))}
                <td
                  style={{
                    border: '1px solid #1f2937',
                    padding: '4px 2px',
                    textAlign: 'center',
                    fontWeight: '700',
                  }}
                >
                  {totalPresent}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    border: '1px solid #1f2937',
                    padding: '4px 5px',
                    fontWeight: '600',
                  }}
                >
                  No. of Days Absent
                </td>
                {MONTHS.map((m) => (
                  <td
                    key={m}
                    style={{
                      border: '1px solid #1f2937',
                      padding: '4px 2px',
                      textAlign: 'center',
                    }}
                  >
                    {bp.attendance.daysAbsent[m]}
                  </td>
                ))}
                <td
                  style={{
                    border: '1px solid #1f2937',
                    padding: '4px 2px',
                    textAlign: 'center',
                    fontWeight: '700',
                  }}
                >
                  {totalAbsent}
                </td>
              </tr>
            </tbody>
          </table>

          <div
            style={{
              textAlign: 'center',
              fontWeight: '800',
              fontSize: '11px',
              letterSpacing: '0.4px',
              marginBottom: '6px',
            }}
          >
            TEACHER&apos;S COMMENTS/REMARKS
          </div>

          <div
            style={{
              border: '1px solid #1f2937',
              marginBottom: '14px',
            }}
          >
            {[
              { label: 'Term 1', val: bp.comments.term1, bordered: true },
              { label: 'Term 2', val: bp.comments.term2, bordered: true },
              { label: 'Term 3', val: bp.comments.term3, bordered: false },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  padding: '7px 10px',
                  minHeight: '42px',
                  borderBottom: item.bordered ? '1px solid #1f2937' : 'none',
                }}
              >
                <div style={{ fontWeight: '700', marginBottom: '2px' }}>
                  {item.label}
                </div>
                <div style={{ color: '#1e293b', whiteSpace: 'pre-wrap' }}>
                  {item.val}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              textAlign: 'center',
              fontWeight: '800',
              fontSize: '11px',
              letterSpacing: '0.4px',
              marginBottom: '8px',
            }}
          >
            PARENTS/GUARDIAN&apos;S SIGNATURE
          </div>

          <div
            style={{
              maxWidth: '430px',
              margin: '0 auto 16px auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              fontSize: '10.5px',
            }}
          >
            {[
              { label: 'Term 1', sig: bp.parentSignatures.term1 },
              { label: 'Term 2', sig: bp.parentSignatures.term2 },
              { label: 'Term 3', sig: bp.parentSignatures.term3 },
            ].map((row) => (
              <div
                key={row.label}
                style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}
              >
                <span style={{ minWidth: '46px', fontWeight: '600' }}>
                  {row.label}
                </span>
                <span
                  style={{
                    flex: 1,
                    borderBottom: '1px solid #1f2937',
                    textAlign: 'center',
                    paddingBottom: '2px',
                    minHeight: '15px',
                    fontStyle: row.sig ? 'italic' : 'normal',
                  }}
                >
                  {row.sig}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              textAlign: 'center',
              fontWeight: '800',
              fontSize: '11px',
              letterSpacing: '0.4px',
              marginBottom: '6px',
            }}
          >
            CERTIFICATE OF TRANSFER
          </div>

          <p style={{ margin: '0 0 8px 0', fontSize: '10.5px' }}>
            This is to certify that the above-named learner has satisfactorily
            completed the requirements for the grade level indicated.
          </p>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              marginBottom: '12px',
              fontSize: '10.5px',
            }}
          >
            <div
              style={{ display: 'flex', alignItems: 'flex-end', gap: '6px' }}
            >
              <span>Admitted to Grade:</span>
              <span
                style={{
                  display: 'inline-block',
                  minWidth: '130px',
                  borderBottom: '1px solid #1f2937',
                  padding: '0 6px 1px 6px',
                  fontWeight: '600',
                }}
              >
                {bp.transfer.admittedToGrade}
              </span>
            </div>
            <div
              style={{ display: 'flex', alignItems: 'flex-end', gap: '6px' }}
            >
              <span>Eligible for Admission to Grade:</span>
              <span
                style={{
                  display: 'inline-block',
                  minWidth: '130px',
                  borderBottom: '1px solid #1f2937',
                  padding: '0 6px 1px 6px',
                  fontWeight: '600',
                }}
              >
                {bp.transfer.eligibleForGrade}
              </span>
            </div>
          </div>

          <div
            style={{
              fontWeight: '700',
              marginBottom: '8px',
              fontSize: '10.5px',
            }}
          >
            Approved:
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              alignItems: 'end',
              marginBottom: '14px',
              textAlign: 'center',
              fontSize: '10px',
            }}
          >
            <div>
              <div
                style={{
                  borderBottom: '1px solid #1f2937',
                  minHeight: '18px',
                  paddingBottom: '2px',
                  fontWeight: '600',
                }}
              >
                {bp.transfer.schoolHeadName}
              </div>
              <div style={{ marginTop: '2px' }}>School Head</div>
            </div>

            <div>
              <div
                style={{
                  borderBottom: '1px solid #1f2937',
                  minHeight: '18px',
                  paddingBottom: '2px',
                  fontWeight: '800',
                }}
              >
                {bp.transfer.adviserName}
              </div>
              <div style={{ marginTop: '2px' }}>Adviser</div>
            </div>
          </div>

          <div
            style={{
              textAlign: 'center',
              fontWeight: '800',
              fontSize: '11px',
              letterSpacing: '0.4px',
              marginBottom: '8px',
            }}
          >
            CANCELLATION OF ELIGIBILITY TO TRANSFER
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr',
              gap: '12px',
              marginBottom: '14px',
              fontSize: '10.5px',
            }}
          >
            <div
              style={{ display: 'flex', alignItems: 'flex-end', gap: '6px' }}
            >
              <span>Admitted in:</span>
              <span
                style={{
                  flex: 1,
                  borderBottom: '1px solid #1f2937',
                  padding: '0 6px 1px 6px',
                  minHeight: '15px',
                }}
              >
                {bp.transfer.admittedIn}
              </span>
            </div>
            <div
              style={{ display: 'flex', alignItems: 'flex-end', gap: '6px' }}
            >
              <span>Date:</span>
              <span
                style={{
                  flex: 1,
                  borderBottom: '1px solid #1f2937',
                  padding: '0 6px 1px 6px',
                  minHeight: '15px',
                }}
              >
                {bp.transfer.cancellationDate}
              </span>
            </div>
          </div>

          <div
            style={{
              maxWidth: '220px',
              margin: '12px auto 0 auto',
              textAlign: 'center',
              fontSize: '10px',
            }}
          >
            <div
              style={{
                borderBottom: '1px solid #1f2937',
                minHeight: '16px',
              }}
            />
            <div style={{ marginTop: '2px' }}>School Head</div>
          </div>
        </div>
      );
    } catch {
      return (
        <div style={{ padding: '16px', color: '#991b1b', fontSize: '12px' }}>
          Hindi ma-load ang Back Page record. I-click ang Log Out at mag-log in
          uli.
        </div>
      );
    }
  };

  // STAFF AUTH GATE PAGE
  if (page === 'staff_auth') {
    const isAdminMode = staffAuthMode === 'admin';

    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#f4f7f5',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '24px',
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        <form
          onSubmit={handleStaffAuthSubmit}
          style={{
            width: '100%',
            maxWidth: '420px',
            background: 'white',
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(6, 95, 70, 0.1)',
            border: '1px solid #d1fae5',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '12px',
            }}
          >
            <EmblemBadge
              src={SCHOOL_LOGO_SRC}
              fallbackText="WTR"
              size={44}
              borderWidth={2}
              fontSize={12}
            />
            <div
              style={{
                display: 'inline-block',
                background: isAdminMode ? '#dcfce7' : '#fef9c3',
                color: isAdminMode ? '#065f46' : '#854d0e',
                border: isAdminMode ? '1px solid #86efac' : '1px solid #fde047',
                fontWeight: '700',
                fontSize: '11px',
                padding: '4px 10px',
                borderRadius: '999px',
              }}
            >
              {isAdminMode
                ? 'SYSTEM ADMIN FULL ACCESS'
                : 'ADVISER AUTHENTICATION'}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '6px',
              background: '#f1f5f9',
              padding: '5px',
              borderRadius: '10px',
              marginBottom: '14px',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setStaffAuthMode('adviser');
                setStaffSecretInput('');
                setStaffAuthError('');
              }}
              style={{
                padding: '8px',
                borderRadius: '7px',
                border: 'none',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer',
                background: !isAdminMode ? '#0f7a3d' : 'transparent',
                color: !isAdminMode ? 'white' : '#334155',
              }}
            >
              Adviser Login
            </button>
            <button
              type="button"
              onClick={() => {
                setStaffAuthMode('admin');
                setStaffSecretInput('');
                setStaffAuthError('');
              }}
              style={{
                padding: '8px',
                borderRadius: '7px',
                border: 'none',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer',
                background: isAdminMode ? '#065f46' : 'transparent',
                color: isAdminMode ? '#FFD54A' : '#334155',
              }}
            >
              Admin Login
            </button>
          </div>

          <h2
            style={{
              color: '#065f46',
              fontSize: '22px',
              margin: '0 0 6px 0',
              fontWeight: '800',
            }}
          >
            {isAdminMode ? 'Admin Sign In' : 'Adviser Sign In'}
          </h2>

          <p
            style={{
              color: '#64748b',
              fontSize: '13px',
              margin: '0 0 16px 0',
              lineHeight: '1.5',
            }}
          >
            {isAdminMode
              ? 'Gamitin ang Admin account na ginawa sa Firebase Authentication para sa buong access.'
              : 'Gamitin ang Adviser account na ginawa sa Firebase Authentication para mag-encode ng grades.'}
          </p>

          {staffAuthError && (
            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#991b1b',
                padding: '9px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '600',
                marginBottom: '14px',
              }}
            >
              {staffAuthError}
            </div>
          )}

          <label
            style={{
              display: 'block',
              fontSize: '12px',
              fontWeight: '700',
              color: '#1e293b',
              marginBottom: '6px',
            }}
          >
            Staff Email
          </label>
          <input
            type="email"
            value={staffEmailInput}
            onChange={(e) => {
              setStaffEmailInput(e.target.value);
              setStaffAuthError('');
            }}
            placeholder={
              isAdminMode ? 'admin@wtrnhs.local' : 'adviser@wtrnhs.local'
            }
            style={{
              width: '100%',
              padding: '11px 12px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              marginBottom: '12px',
              boxSizing: 'border-box',
              fontSize: '13px',
            }}
          />

          <label
            style={{
              display: 'block',
              fontSize: '12px',
              fontWeight: '700',
              color: '#1e293b',
              marginBottom: '6px',
            }}
          >
            {isAdminMode ? 'Admin Password' : 'Adviser Password'}
          </label>
          <input
            type="password"
            value={staffSecretInput}
            onChange={(e) => {
              setStaffSecretInput(e.target.value);
              setStaffAuthError('');
            }}
            placeholder="Enter password"
            style={{
              width: '100%',
              padding: '11px 12px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              marginBottom: '16px',
              boxSizing: 'border-box',
              fontSize: '14px',
            }}
          />

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => {
                setStaffAuthError('');
                setStaffSecretInput('');
                setPage('login');
              }}
              style={{
                flex: 1,
                padding: '11px 14px',
                background: 'white',
                color: '#334155',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              Back
            </button>
            <button
              type="submit"
              disabled={staffAuthLoading}
              style={{
                flex: 1.4,
                padding: '11px 14px',
                background: 'linear-gradient(135deg, #065f46, #0f7a3d)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
                opacity: staffAuthLoading ? 0.7 : 1,
              }}
            >
              {staffAuthLoading
                ? 'Signing in...'
                : isAdminMode
                ? 'Unlock Admin Access'
                : 'Unlock Encoder'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // LOGIN PAGE
  if (page === 'login') {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#f4f7f5',
          display: 'flex',
          flexWrap: 'wrap',
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        <div
          style={{
            flex: '1 1 380px',
            background:
              'linear-gradient(180deg, #065f46 0%, #0f7a3d 65%, #15803d 100%)',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '40px 28px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              marginBottom: '22px',
            }}
          >
            <EmblemBadge
              src={SCHOOL_LOGO_SRC}
              fallbackText="WTR"
              size={112}
              borderWidth={4}
              fontSize={24}
              shadow
            />
            <EmblemBadge
              src={DEPED_LOGO_SRC}
              fallbackText="DepEd"
              size={84}
              borderWidth={3}
              fontSize={16}
              shadow
            />
          </div>

          <h1
            style={{
              textAlign: 'center',
              fontSize: '28px',
              fontWeight: '700',
              lineHeight: '1.25',
              maxWidth: '440px',
              margin: '0 0 10px 0',
            }}
          >
            WEST TABACAL REGION NATIONAL HIGH SCHOOL
          </h1>

          <p
            style={{
              fontSize: '14px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#FFD54A',
              fontWeight: '700',
              margin: '0 0 24px 0',
            }}
          >
            Online SF9 Portal
          </p>

          <p
            style={{
              fontStyle: 'italic',
              fontSize: '13px',
              opacity: 0.85,
              textAlign: 'center',
              maxWidth: '320px',
            }}
          >
            &ldquo;Together, let us make a difference.&rdquo;
          </p>
        </div>

        <div
          style={{
            flex: '1 1 380px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '24px',
          }}
        >
          <form
            onSubmit={handleStudentLogin}
            style={{
              width: '100%',
              maxWidth: '460px',
              background: 'white',
              padding: '32px',
              borderRadius: '16px',
              boxShadow: '0 10px 30px rgba(6, 95, 70, 0.08)',
              border: '1px solid #d1fae5',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                background: '#fef9c3',
                color: '#854d0e',
                border: '1px solid #fde047',
                fontWeight: '700',
                fontSize: '12px',
                padding: '5px 12px',
                borderRadius: '999px',
                marginBottom: '10px',
              }}
            >
              RESTRICTED LEARNER ACCESS
            </div>

            <h2
              style={{
                color: '#065f46',
                fontSize: '26px',
                margin: '0 0 6px 0',
                fontWeight: '700',
              }}
            >
              Welcome, Learner
            </h2>

            <p
              style={{
                color: '#64748b',
                fontSize: '13px',
                lineHeight: '1.5',
                margin: '0 0 16px 0',
              }}
            >
              May sariling password ang bawat learner account para sa seguridad
              ng iyong SF9 record. ({cloudStatus})
            </p>

            {loginError && (
              <div
                style={{
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#991b1b',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  fontSize: '12px',
                  fontWeight: '600',
                  marginBottom: '14px',
                  lineHeight: '1.45',
                }}
              >
                {loginError}
              </div>
            )}

            <label
              style={{
                display: 'block',
                marginBottom: '5px',
                fontWeight: '600',
                fontSize: '12px',
                color: '#1e293b',
              }}
            >
              Curriculum / Program
            </label>
            <select
              value={curriculum}
              onChange={(e) => handleCurriculumChange(e.target.value)}
              style={{
                width: '100%',
                padding: '11px 12px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                marginBottom: '12px',
                boxSizing: 'border-box',
                fontSize: '13px',
                background: 'white',
              }}
            >
              {Object.keys(CURRICULUM_DATA).map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.3fr',
                gap: '10px',
                marginBottom: '12px',
              }}
            >
              <div>
                <label
                  style={{
                    display: 'block',
                    marginBottom: '5px',
                    fontWeight: '600',
                    fontSize: '12px',
                    color: '#1e293b',
                  }}
                >
                  Grade Level
                </label>
                <select
                  value={gradeLevel}
                  onChange={(e) => handleGradeChange(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '11px 12px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    boxSizing: 'border-box',
                    fontSize: '13px',
                    background: 'white',
                  }}
                >
                  {CURRICULUM_DATA[curriculum].grades.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    marginBottom: '5px',
                    fontWeight: '600',
                    fontSize: '12px',
                    color: '#1e293b',
                  }}
                >
                  Section
                </label>
                <select
                  value={section}
                  onChange={(e) => {
                    setSection(e.target.value);
                    setLoginError('');
                  }}
                  style={{
                    width: '100%',
                    padding: '11px 12px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    boxSizing: 'border-box',
                    fontSize: '13px',
                    background: 'white',
                  }}
                >
                  {availableSections.map((sec) => (
                    <option key={sec} value={sec}>
                      {sec}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label
              style={{
                display: 'block',
                marginBottom: '5px',
                fontWeight: '600',
                fontSize: '12px',
                color: '#1e293b',
              }}
            >
              Student Name
            </label>
            <input
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                setLoginError('');
              }}
              placeholder="LAST NAME, FIRST NAME"
              style={{
                width: '100%',
                padding: '11px 12px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                marginBottom: '12px',
                boxSizing: 'border-box',
                fontSize: '13px',
              }}
            />

            <label
              style={{
                display: 'block',
                marginBottom: '5px',
                fontWeight: '600',
                fontSize: '12px',
                color: '#1e293b',
              }}
            >
              LRN
            </label>
            <input
              value={lrn}
              onChange={(e) => {
                setLrn(e.target.value);
                setLoginError('');
              }}
              placeholder="Enter 12-digit LRN"
              style={{
                width: '100%',
                padding: '11px 12px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                marginBottom: '12px',
                boxSizing: 'border-box',
                fontSize: '13px',
              }}
            />

            <label
              style={{
                display: 'block',
                marginBottom: '5px',
                fontWeight: '600',
                fontSize: '12px',
                color: '#1e293b',
              }}
            >
              Learner Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setLoginError('');
              }}
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '11px 12px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                marginBottom: '16px',
                boxSizing: 'border-box',
                fontSize: '13px',
              }}
            />

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'linear-gradient(135deg, #065f46, #0f7a3d)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontWeight: '700',
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              View My SF9 Record
            </button>

            <div
              style={{
                marginTop: '14px',
                paddingTop: '12px',
                borderTop: '1px solid #f1f5f9',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
                fontSize: '11px',
                color: '#64748b',
              }}
            >
              <span>
                Demo: 123456789012 / <strong>juan123</strong> (G7: maria123 •
                G11: pedro123)
              </span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => {
                    setStaffAuthMode('adviser');
                    setStaffAuthError('');
                    setStaffSecretInput('');
                    setPage('staff_auth');
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#0f7a3d',
                    fontWeight: '700',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    fontSize: '11px',
                  }}
                >
                  Adviser Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStaffAuthMode('admin');
                    setStaffAuthError('');
                    setStaffSecretInput('');
                    setPage('staff_auth');
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#065f46',
                    fontWeight: '800',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    fontSize: '11px',
                  }}
                >
                  Admin Login
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // PORTAL SHELL
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4f7f5',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: '#0f172a',
      }}
    >
      <header
        style={{
          background: 'white',
          borderBottom: '2px solid #e2e8f0',
          padding: '12px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <EmblemBadge
            src={SCHOOL_LOGO_SRC}
            fallbackText="WTR"
            size={42}
            borderWidth={2}
            fontSize={12}
          />
          <EmblemBadge
            src={DEPED_LOGO_SRC}
            fallbackText="DepEd"
            size={36}
            borderWidth={2}
            fontSize={10}
          />
          <div>
            <div
              style={{
                fontWeight: '800',
                fontSize: '15px',
                letterSpacing: '0.3px',
                color: '#065f46',
              }}
            >
              WEST TABACAL REGION NATIONAL HIGH SCHOOL
            </div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>
              {role === 'student' && activeStudent
                ? `${activeStudent.curriculum} • ${activeStudent.gradeLevel} - ${activeStudent.section}`
                : role === 'admin'
                ? `System Admin (${staffEmailUser || 'Full Access'}) • ${cloudStatus}`
                : `Adviser (${staffEmailUser || 'Verified'}) • ${cloudStatus}`}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              borderRadius: '10px',
              padding: '6px 12px',
            }}
          >
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: '#0f7a3d',
                color: '#FFD54A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '13px',
                fontWeight: '800',
              }}
            >
              {role === 'student' && activeStudent
                ? activeStudent.name.charAt(0)
                : role === 'admin'
                ? '★'
                : 'A'}
            </div>
            <div style={{ lineHeight: '1.2' }}>
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#065f46',
                }}
              >
                {role === 'student' && activeStudent
                  ? activeStudent.name
                  : role === 'admin'
                  ? 'SYSTEM ADMIN'
                  : 'CLASS ADVISER'}
              </div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>
                {role === 'student' && activeStudent
                  ? `LRN: ${activeStudent.lrn}`
                  : role === 'admin'
                  ? `Full Access (${students.length} total students)`
                  : 'Verified Adviser'}
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            style={{
              background: 'white',
              border: '1px solid #cbd5e1',
              color: '#334155',
              padding: '8px 14px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Log Out
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1 }}>
        <aside
          style={{
            width: '240px',
            background: 'linear-gradient(180deg, #065f46 0%, #0f7a3d 100%)',
            color: 'white',
            padding: '24px 16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginBottom: '12px',
                }}
              >
                <EmblemBadge
                  src={SCHOOL_LOGO_SRC}
                  fallbackText="WTR"
                  size={64}
                  borderWidth={3}
                  fontSize={15}
                  shadow
                />
              </div>
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  lineHeight: '1.35',
                  textTransform: 'uppercase',
                }}
              >
                West Tabacal Region National High School
              </div>
              <div
                style={{
                  fontSize: '10px',
                  letterSpacing: '1px',
                  color: '#FFD54A',
                  fontWeight: '700',
                  marginTop: '6px',
                }}
              >
                ONLINE SF9 PORTAL
              </div>
            </div>

            <nav
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              {role === 'student' && activeStudent && (
                <>
                  <button
                    onClick={() => {
                      setActiveTab('dashboard');
                      setPage('dashboard');
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      width: '100%',
                      textAlign: 'left',
                      padding: '11px 14px',
                      borderRadius: '8px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: '700',
                      background:
                        activeTab === 'dashboard' ? '#FFD54A' : 'transparent',
                      color: activeTab === 'dashboard' ? '#065f46' : 'white',
                    }}
                  >
                    <span>🏠</span>
                    <span>Dashboard</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab('reportcard');
                      setPage('reportcard');
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      width: '100%',
                      textAlign: 'left',
                      padding: '11px 14px',
                      borderRadius: '8px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: '700',
                      background:
                        activeTab === 'reportcard' ? '#FFD54A' : 'transparent',
                      color: activeTab === 'reportcard' ? '#065f46' : 'white',
                    }}
                  >
                    <span>📄</span>
                    <span>My Report Card</span>
                  </button>
                </>
              )}

              {isStaff && (
                <button
                  onClick={() => {
                    setActiveTab('encoder');
                    setPage('encoder');
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    textAlign: 'left',
                    padding: '11px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '700',
                    background:
                      activeTab === 'encoder' ? '#FFD54A' : 'transparent',
                    color: activeTab === 'encoder' ? '#065f46' : 'white',
                  }}
                >
                  <span>✏️</span>
                  <span>
                    {role === 'admin'
                      ? 'All Records & Encoder'
                      : 'Encode Grades'}
                  </span>
                </button>
              )}

              <button
                onClick={handleLogout}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  width: '100%',
                  textAlign: 'left',
                  padding: '11px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '500',
                  background: 'transparent',
                  color: 'rgba(255,255,255,0.9)',
                  marginTop: '6px',
                }}
              >
                <span>↪</span>
                <span>Log Out</span>
              </button>
            </nav>
          </div>

          <div
            style={{
              textAlign: 'center',
              fontSize: '11px',
              opacity: 0.85,
              lineHeight: '1.5',
              paddingTop: '20px',
            }}
          >
            <div
              style={{
                fontStyle: 'italic',
                marginBottom: '12px',
                color: '#fef08a',
              }}
            >
              &ldquo;Together, let us make a difference.&rdquo;
            </div>
            <div>© 2026</div>
            <div>West Tabacal Region National High School</div>
          </div>
        </aside>

        <main
          style={{
            flex: 1,
            padding: '24px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          {role === 'student' && activeStudent && page === 'dashboard' && (
            <div
              style={{
                width: '100%',
                maxWidth: '840px',
                background: 'white',
                borderRadius: '18px',
                padding: '24px',
                boxShadow: '0 8px 24px rgba(6, 95, 70, 0.06)',
                border: '1px solid #d1fae5',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
              }}
            >
              <div
                style={{
                  background:
                    'linear-gradient(135deg, #065f46 0%, #0f7a3d 60%, #16a34a 100%)',
                  color: 'white',
                  borderRadius: '14px',
                  padding: '24px 28px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '11px',
                      letterSpacing: '1.5px',
                      textTransform: 'uppercase',
                      color: '#FFD54A',
                      fontWeight: '700',
                      marginBottom: '8px',
                    }}
                  >
                    {activeStudent.curriculum}
                  </div>
                  <h1
                    style={{
                      fontSize: '26px',
                      fontWeight: '700',
                      margin: '0 0 8px 0',
                      lineHeight: '1.2',
                    }}
                  >
                    Welcome, {activeStudent.name}
                  </h1>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '13px',
                      opacity: 0.92,
                      maxWidth: '460px',
                      lineHeight: '1.5',
                    }}
                  >
                    Sariling learner dashboard mo ito. Buksan ang iyong SF9 card
                    kapag handa ka nang tingnan ito.
                  </p>
                </div>

                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.14)',
                    border: '1px solid #FFD54A',
                    borderRadius: '12px',
                    padding: '14px 20px',
                    textAlign: 'center',
                    minWidth: '110px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '24px',
                      fontWeight: '800',
                      color: '#FFD54A',
                    }}
                  >
                    SF9
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      opacity: 0.95,
                      marginTop: '2px',
                    }}
                  >
                    Term 1 – 3
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                  gap: '14px',
                }}
              >
                <div
                  style={{
                    border: '1px solid #d1fae5',
                    borderLeft: '4px solid #0f7a3d',
                    borderRadius: '12px',
                    padding: '16px 18px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: '700',
                      color: '#64748b',
                    }}
                  >
                    STUDENT NAME
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#065f46',
                      marginTop: '4px',
                    }}
                  >
                    {activeStudent.name}
                  </div>
                </div>

                <div
                  style={{
                    border: '1px solid #d1fae5',
                    borderLeft: '4px solid #FFD54A',
                    borderRadius: '12px',
                    padding: '16px 18px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: '700',
                      color: '#64748b',
                    }}
                  >
                    LRN
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#065f46',
                      marginTop: '4px',
                    }}
                  >
                    {activeStudent.lrn}
                  </div>
                </div>

                <div
                  style={{
                    border: '1px solid #d1fae5',
                    borderLeft: '4px solid #22c55e',
                    borderRadius: '12px',
                    padding: '16px 18px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: '700',
                      color: '#64748b',
                    }}
                  >
                    GRADE &amp; SECTION
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#065f46',
                      marginTop: '4px',
                    }}
                  >
                    {activeStudent.gradeLevel} - {activeStudent.section}
                  </div>
                </div>
              </div>

              <div
                style={{
                  border: '1px solid #d1fae5',
                  borderRadius: '12px',
                  padding: '20px',
                  background: '#f8faf9',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <h2
                    style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#065f46',
                      margin: '0 0 4px 0',
                    }}
                  >
                    My Learner&apos;s Performance Report
                  </h2>
                  <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>
                    View your official SF9 Front Page and Back Page (Term 1 –
                    3).
                  </p>
                </div>

                <button
                  onClick={() => {
                    setActiveTab('reportcard');
                    setPage('reportcard');
                  }}
                  style={{
                    background: '#0f7a3d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '11px 18px',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  📄 View My Card
                </button>
              </div>
            </div>
          )}

          {role === 'student' && activeStudent && page === 'reportcard' && (
            <div
              style={{
                width: '100%',
                maxWidth: '920px',
                background: 'white',
                borderRadius: '18px',
                padding: '22px',
                boxShadow: '0 8px 24px rgba(6, 95, 70, 0.06)',
                border: '1px solid #d1fae5',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div>
                  <h1
                    style={{
                      fontSize: '20px',
                      fontWeight: '800',
                      color: '#065f46',
                      margin: 0,
                    }}
                  >
                    My SF9 Card
                  </h1>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    {activeStudent.curriculum} • {activeStudent.gradeLevel} -{' '}
                    {activeStudent.section}
                  </div>
                </div>

                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <button
                    onClick={() => window.print()}
                    style={{
                      background: '#0f7a3d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px 13px',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    🖨 Print Card
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('dashboard');
                      setPage('dashboard');
                    }}
                    style={{
                      background: 'white',
                      color: '#065f46',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      padding: '8px 13px',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    ← Student Dashboard
                  </button>
                </div>
              </div>

              <div
                style={{
                  background: '#f1f5f9',
                  padding: '6px',
                  borderRadius: '12px',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px',
                }}
              >
                <button
                  onClick={() => setSf9Page('front')}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '700',
                    background: sf9Page === 'front' ? '#0f7a3d' : 'transparent',
                    color: sf9Page === 'front' ? 'white' : '#334155',
                  }}
                >
                  📄 Front Page
                </button>
                <button
                  onClick={() => setSf9Page('back')}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '700',
                    background: sf9Page === 'back' ? '#0f7a3d' : 'transparent',
                    color: sf9Page === 'back' ? 'white' : '#334155',
                  }}
                >
                  📋 Back Page
                </button>
              </div>

              <div
                style={{
                  background: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  borderRadius: '14px',
                  padding: '18px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginBottom: '10px',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: 'white',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      padding: '4px 10px',
                      fontSize: '12px',
                      fontWeight: '700',
                      color: '#065f46',
                    }}
                  >
                    <button
                      onClick={() => setZoom((z) => Math.max(80, z - 10))}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      −
                    </button>
                    <span>{zoom}%</span>
                    <button
                      onClick={() => setZoom((z) => Math.min(120, z + 10))}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    maxWidth: '720px',
                    margin: '0 auto',
                    background: 'white',
                    border: '1px solid #cbd5e1',
                    padding: '26px 28px',
                    transform: `scale(${zoom / 100})`,
                    transformOrigin: 'top center',
                    fontSize: '12px',
                  }}
                >
                  {sf9Page === 'front' ? (
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          borderBottom: '2px solid #065f46',
                          paddingBottom: '10px',
                          marginBottom: '12px',
                        }}
                      >
                        <EmblemBadge
                          src={DEPED_LOGO_SRC}
                          fallbackText="DepEd"
                          size={48}
                          borderWidth={2}
                          fontSize={10}
                        />
                        <div style={{ textAlign: 'center', flex: 1 }}>
                          <div style={{ fontSize: '10px' }}>
                            Republic of the Philippines
                          </div>
                          <div
                            style={{
                              fontWeight: '800',
                              fontSize: '11px',
                              color: '#065f46',
                            }}
                          >
                            DEPARTMENT OF EDUCATION
                          </div>
                          <div style={{ fontWeight: '700', fontSize: '12px' }}>
                            WEST TABACAL REGION NATIONAL HIGH SCHOOL
                          </div>
                          <div
                            style={{
                              fontWeight: '800',
                              fontSize: '13px',
                              color: '#065f46',
                              marginTop: '3px',
                            }}
                          >
                            LEARNER&apos;S PERFORMANCE REPORT (SF9)
                          </div>
                        </div>
                        <EmblemBadge
                          src={SCHOOL_LOGO_SRC}
                          fallbackText="WTR"
                          size={48}
                          borderWidth={2}
                          fontSize={11}
                        />
                      </div>

                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.4fr 1fr',
                          gap: '6px 16px',
                          marginBottom: '12px',
                          fontSize: '11px',
                        }}
                      >
                        <div>
                          <strong>Name:</strong> {activeStudent.name}
                        </div>
                        <div>
                          <strong>Grade &amp; Section:</strong>{' '}
                          {activeStudent.gradeLevel} - {activeStudent.section}
                        </div>
                        <div>
                          <strong>LRN:</strong> {activeStudent.lrn}
                        </div>
                        <div>
                          <strong>Curriculum:</strong>{' '}
                          {activeStudent.curriculum}
                        </div>
                      </div>

                      <table
                        style={{
                          width: '100%',
                          borderCollapse: 'collapse',
                          fontSize: '11px',
                        }}
                      >
                        <thead>
                          <tr style={{ background: '#065f46', color: 'white' }}>
                            <th
                              rowSpan={2}
                              style={{
                                border: '1px solid #065f46',
                                padding: '6px',
                                textAlign: 'left',
                              }}
                            >
                              Subjects
                            </th>
                            <th
                              colSpan={3}
                              style={{
                                border: '1px solid #065f46',
                                padding: '4px 6px',
                                textAlign: 'center',
                              }}
                            >
                              TERM
                            </th>
                            <th
                              rowSpan={2}
                              style={{
                                border: '1px solid #065f46',
                                padding: '6px',
                                width: '68px',
                              }}
                            >
                              FINAL GRADE
                            </th>
                            <th
                              rowSpan={2}
                              style={{
                                border: '1px solid #065f46',
                                padding: '6px',
                                width: '76px',
                              }}
                            >
                              REMARKS
                            </th>
                          </tr>
                          <tr style={{ background: '#0f7a3d', color: 'white' }}>
                            <th
                              style={{
                                border: '1px solid #065f46',
                                padding: '4px',
                                width: '44px',
                              }}
                            >
                              1
                            </th>
                            <th
                              style={{
                                border: '1px solid #065f46',
                                padding: '4px',
                                width: '44px',
                              }}
                            >
                              2
                            </th>
                            <th
                              style={{
                                border: '1px solid #065f46',
                                padding: '4px',
                                width: '44px',
                              }}
                            >
                              3
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {subjects.map((sub) => {
                            const finalGrade = computeFinalGrade(sub);
                            return (
                              <tr key={sub.name}>
                                <td
                                  style={{
                                    border: '1px solid #cbd5e1',
                                    padding: '5px 6px',
                                  }}
                                >
                                  {sub.name}
                                </td>
                                <td
                                  style={{
                                    border: '1px solid #cbd5e1',
                                    padding: '5px',
                                    textAlign: 'center',
                                  }}
                                >
                                  {sub.t1}
                                </td>
                                <td
                                  style={{
                                    border: '1px solid #cbd5e1',
                                    padding: '5px',
                                    textAlign: 'center',
                                  }}
                                >
                                  {sub.t2}
                                </td>
                                <td
                                  style={{
                                    border: '1px solid #cbd5e1',
                                    padding: '5px',
                                    textAlign: 'center',
                                  }}
                                >
                                  {sub.t3}
                                </td>
                                <td
                                  style={{
                                    border: '1px solid #cbd5e1',
                                    padding: '5px',
                                    textAlign: 'center',
                                    fontWeight: '700',
                                  }}
                                >
                                  {finalGrade}
                                </td>
                                <td
                                  style={{
                                    border: '1px solid #cbd5e1',
                                    padding: '5px',
                                    textAlign: 'center',
                                    color: '#0f7a3d',
                                    fontWeight: '600',
                                  }}
                                >
                                  {finalGrade >= 75 ? 'Passed' : 'Failed'}
                                </td>
                              </tr>
                            );
                          })}
                          <tr style={{ background: '#fef9c3' }}>
                            <td
                              colSpan={4}
                              style={{
                                border: '1px solid #cbd5e1',
                                padding: '6px',
                                fontWeight: '800',
                                textAlign: 'right',
                                color: '#065f46',
                              }}
                            >
                              General Average
                            </td>
                            <td
                              style={{
                                border: '1px solid #cbd5e1',
                                padding: '6px',
                                textAlign: 'center',
                                fontWeight: '800',
                                color: '#065f46',
                              }}
                            >
                              {generalAverage}
                            </td>
                            <td
                              style={{
                                border: '1px solid #cbd5e1',
                                padding: '6px',
                                textAlign: 'center',
                                fontWeight: '800',
                                color: '#065f46',
                              }}
                            >
                              {Number(generalAverage) >= 75
                                ? 'Passed'
                                : 'Failed'}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    renderSf9BackPage(activeStudent)
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ADVISER / ADMIN ENCODER PAGE */}
          {isStaff && page === 'encoder' && (
            <div
              style={{
                width: '100%',
                maxWidth: '960px',
                background: 'white',
                borderRadius: '18px',
                padding: '24px',
                boxShadow: '0 8px 24px rgba(6, 95, 70, 0.06)',
                border: '1px solid #d1fae5',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      color: '#0f7a3d',
                    }}
                  >
                    {role === 'admin'
                      ? `ADMIN FULL ACCESS • ${cloudStatus}`
                      : `ADVISER GRADE, PASSWORD & SF9 BACK PAGE ENCODER • ${cloudStatus}`}
                  </div>
                  <h1
                    style={{
                      fontSize: '22px',
                      fontWeight: '800',
                      color: '#065f46',
                      margin: '4px 0',
                    }}
                  >
                    Encode Student Grades, Passwords &amp; SF9 Back Page
                  </h1>
                  <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>
                    Instant ang update sa screen at awtomatikong naka-save sa
                    storage / Firestore (`students` collection).
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={handleDownloadCsvTemplate}
                    style={{
                      background: '#fef9c3',
                      color: '#065f46',
                      border: '1px solid #fde047',
                      borderRadius: '8px',
                      padding: '9px 12px',
                      fontWeight: '700',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    ⬇ Download CSV Template
                  </button>

                  <label
                    style={{
                      background: '#0f7a3d',
                      color: 'white',
                      borderRadius: '8px',
                      padding: '9px 12px',
                      fontWeight: '700',
                      fontSize: '12px',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <span>⬆ Upload Section CSV</span>
                    <input
                      type="file"
                      accept=".csv,text/csv"
                      onChange={handleCsvUpload}
                      style={{ display: 'none' }}
                    />
                  </label>

                  <button
                    type="button"
                    onClick={handleExportSectionCsv}
                    style={{
                      background: '#065f46',
                      color: '#FFD54A',
                      border: '1px solid #065f46',
                      borderRadius: '8px',
                      padding: '9px 12px',
                      fontWeight: '700',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    📤 Export Section CSV
                  </button>
                </div>
              </div>

              {role === 'admin' && (
                <div
                  style={{
                    background: '#f0fdf4',
                    border: '1px solid #bbf7d0',
                    borderRadius: '12px',
                    padding: '12px 14px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: '800',
                      color: '#065f46',
                      marginBottom: '8px',
                    }}
                  >
                    ADMIN QUICK DIRECTORY — ALL ENCODED STUDENTS (
                    {students.length})
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table
                      style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        fontSize: '11px',
                        background: 'white',
                      }}
                    >
                      <thead>
                        <tr style={{ background: '#065f46', color: 'white' }}>
                          <th style={{ padding: '6px', textAlign: 'left' }}>
                            Name
                          </th>
                          <th style={{ padding: '6px', textAlign: 'left' }}>
                            LRN
                          </th>
                          <th style={{ padding: '6px', textAlign: 'left' }}>
                            Grade &amp; Section
                          </th>
                          <th style={{ padding: '6px', textAlign: 'left' }}>
                            Password
                          </th>
                          <th style={{ padding: '6px', textAlign: 'center' }}>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map((st) => (
                          <tr
                            key={st.lrn}
                            style={{ borderBottom: '1px solid #e2e8f0' }}
                          >
                            <td style={{ padding: '6px', fontWeight: '700' }}>
                              {st.name}
                            </td>
                            <td style={{ padding: '6px' }}>{st.lrn}</td>
                            <td style={{ padding: '6px' }}>
                              {st.gradeLevel} - {st.section}
                            </td>
                            <td style={{ padding: '6px', fontWeight: '600' }}>
                              {normalizeStudent(st).password}
                            </td>
                            <td style={{ padding: '6px', textAlign: 'center' }}>
                              <button
                                type="button"
                                onClick={() => {
                                  setEncCurriculum(st.curriculum);
                                  setEncGrade(st.gradeLevel);
                                  setEncSection(st.section);
                                  setSelectedStudentLrn(st.lrn);
                                }}
                                style={{
                                  background: '#fef9c3',
                                  color: '#065f46',
                                  border: '1px solid #fde047',
                                  borderRadius: '6px',
                                  padding: '4px 8px',
                                  fontWeight: '700',
                                  fontSize: '10px',
                                  cursor: 'pointer',
                                }}
                              >
                                Select
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {saveMessage && (
                <div
                  style={{
                    background: '#fef9c3',
                    border: '1px solid #fde047',
                    color: '#065f46',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: '700',
                  }}
                >
                  {saveMessage}
                </div>
              )}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '12px',
                  background: '#f0fdf4',
                  padding: '14px',
                  borderRadius: '12px',
                  border: '1px solid #bbf7d0',
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      fontWeight: '700',
                      color: '#065f46',
                      marginBottom: '4px',
                    }}
                  >
                    CURRICULUM
                  </label>
                  <select
                    value={encCurriculum}
                    onChange={(e) => {
                      const nextCurr = e.target.value;
                      setEncCurriculum(nextCurr);
                      const firstG = CURRICULUM_DATA[nextCurr].grades[0];
                      setEncGrade(firstG);
                      const firstSec = (INITIAL_SECTIONS[
                        `${nextCurr}|${firstG}`
                      ] || ['Section A'])[0];
                      setEncSection(firstSec);
                    }}
                    style={{
                      width: '100%',
                      padding: '9px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                    }}
                  >
                    {Object.keys(CURRICULUM_DATA).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      fontWeight: '700',
                      color: '#065f46',
                      marginBottom: '4px',
                    }}
                  >
                    GRADE LEVEL
                  </label>
                  <select
                    value={encGrade}
                    onChange={(e) => {
                      const nextG = e.target.value;
                      setEncGrade(nextG);
                      const firstSec = (INITIAL_SECTIONS[
                        `${encCurriculum}|${nextG}`
                      ] || ['Section A'])[0];
                      setEncSection(firstSec);
                    }}
                    style={{
                      width: '100%',
                      padding: '9px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                    }}
                  >
                    {CURRICULUM_DATA[encCurriculum].grades.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      fontWeight: '700',
                      color: '#065f46',
                      marginBottom: '4px',
                    }}
                  >
                    SECTION
                  </label>
                  <select
                    value={encSection}
                    onChange={(e) => setEncSection(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '9px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                    }}
                  >
                    {encAvailableSections.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <form
                onSubmit={handleAddStudent}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.4fr 1.1fr 1fr 0.6fr auto',
                  gap: '10px',
                  alignItems: 'end',
                  border: '1px solid #e2e8f0',
                  padding: '14px',
                  borderRadius: '12px',
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      fontWeight: '700',
                      marginBottom: '4px',
                    }}
                  >
                    New Student Name (LAST, FIRST)
                  </label>
                  <input
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="e.g. GOMEZ, ANA"
                    style={{
                      width: '100%',
                      padding: '9px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      fontWeight: '700',
                      marginBottom: '4px',
                    }}
                  >
                    12-Digit LRN
                  </label>
                  <input
                    value={newStudentLrn}
                    onChange={(e) => setNewStudentLrn(e.target.value)}
                    placeholder="e.g. 103456789099"
                    style={{
                      width: '100%',
                      padding: '9px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      fontWeight: '700',
                      marginBottom: '4px',
                    }}
                  >
                    Student Password
                  </label>
                  <input
                    type="text"
                    value={newStudentPassword}
                    onChange={(e) => setNewStudentPassword(e.target.value)}
                    placeholder="e.g. ana123"
                    style={{
                      width: '100%',
                      padding: '9px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      fontWeight: '700',
                      marginBottom: '4px',
                    }}
                  >
                    Class No.
                  </label>
                  <input
                    value={newClassNo}
                    onChange={(e) => setNewClassNo(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '9px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    background: '#0f7a3d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontWeight: '700',
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  + Add Student
                </button>
              </form>

              {studentsInEncSection.length === 0 ? (
                <div
                  style={{
                    padding: '20px',
                    borderRadius: '12px',
                    background: '#f8fafc',
                    border: '1px dashed #cbd5e1',
                    textAlign: 'center',
                    fontSize: '13px',
                    color: '#64748b',
                  }}
                >
                  Wala pang naka-encode na student sa{' '}
                  <strong>
                    {encGrade} - {encSection}
                  </strong>
                  . Mag-upload ng CSV o magdagdag sa form sa itaas.
                </div>
              ) : (
                <div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.4fr 1fr',
                      gap: '12px',
                      marginBottom: '12px',
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '11px',
                          fontWeight: '700',
                          color: '#065f46',
                          marginBottom: '4px',
                        }}
                      >
                        SELECT STUDENT IN {encGrade.toUpperCase()} -{' '}
                        {encSection.toUpperCase()} (
                        {studentsInEncSection.length} enrolled)
                      </label>
                      <select
                        value={editingStudent?.lrn || ''}
                        onChange={(e) => setSelectedStudentLrn(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '10px',
                          borderRadius: '8px',
                          border: '1px solid #0f7a3d',
                          fontWeight: '700',
                          color: '#065f46',
                        }}
                      >
                        {studentsInEncSection.map((st) => (
                          <option key={st.lrn} value={st.lrn}>
                            #{st.classNo} — {st.name} (LRN: {st.lrn})
                          </option>
                        ))}
                      </select>
                    </div>

                    {editingStudent && (
                      <div>
                        <label
                          style={{
                            display: 'block',
                            fontSize: '11px',
                            fontWeight: '700',
                            color: '#065f46',
                            marginBottom: '4px',
                          }}
                        >
                          INDIVIDUAL STUDENT PASSWORD
                        </label>
                        <input
                          type="text"
                          value={editingStudent.password}
                          onChange={(e) =>
                            handleStudentPasswordChange(
                              editingStudent.lrn,
                              e.target.value
                            )
                          }
                          onBlur={() => flushCloudQueueNow()}
                          placeholder="Student login password"
                          style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            boxSizing: 'border-box',
                            fontWeight: '600',
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '8px',
                      background: '#f1f5f9',
                      padding: '6px',
                      borderRadius: '10px',
                      marginBottom: '14px',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setEncoderSubTab('grades')}
                      style={{
                        padding: '9px 12px',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '700',
                        background:
                          encoderSubTab === 'grades'
                            ? '#0f7a3d'
                            : 'transparent',
                        color: encoderSubTab === 'grades' ? 'white' : '#334155',
                      }}
                    >
                      📝 Term 1 – 3 Subject Grades (Front Page)
                    </button>
                    <button
                      type="button"
                      onClick={() => setEncoderSubTab('backpage')}
                      style={{
                        padding: '9px 12px',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '700',
                        background:
                          encoderSubTab === 'backpage'
                            ? '#0f7a3d'
                            : 'transparent',
                        color:
                          encoderSubTab === 'backpage' ? 'white' : '#334155',
                      }}
                    >
                      📋 SF9 Back Page (Attendance, Remarks &amp; Transfer)
                    </button>
                  </div>

                  {editingStudent && encoderSubTab === 'grades' && (
                    <table
                      style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        fontSize: '12px',
                      }}
                    >
                      <thead>
                        <tr style={{ background: '#065f46', color: 'white' }}>
                          <th style={{ padding: '8px', textAlign: 'left' }}>
                            Subject
                          </th>
                          <th style={{ padding: '8px', width: '80px' }}>
                            Term 1
                          </th>
                          <th style={{ padding: '8px', width: '80px' }}>
                            Term 2
                          </th>
                          <th style={{ padding: '8px', width: '80px' }}>
                            Term 3
                          </th>
                          <th style={{ padding: '8px', width: '80px' }}>
                            Final
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {editingStudent.subjects.map((sub, idx) => (
                          <tr
                            key={sub.name}
                            style={{ borderBottom: '1px solid #e2e8f0' }}
                          >
                            <td
                              style={{ padding: '7px 8px', fontWeight: '600' }}
                            >
                              {sub.name}
                            </td>
                            {['t1', 't2', 't3'].map((tKey) => (
                              <td
                                key={tKey}
                                style={{ padding: '6px', textAlign: 'center' }}
                              >
                                <input
                                  type="number"
                                  min="60"
                                  max="100"
                                  value={sub[tKey]}
                                  onChange={(e) =>
                                    handleGradeCellChange(
                                      editingStudent.lrn,
                                      idx,
                                      tKey,
                                      e.target.value
                                    )
                                  }
                                  onBlur={() => flushCloudQueueNow()}
                                  style={{
                                    width: '60px',
                                    padding: '5px',
                                    textAlign: 'center',
                                    borderRadius: '6px',
                                    border: '1px solid #cbd5e1',
                                  }}
                                />
                              </td>
                            ))}
                            <td
                              style={{
                                padding: '6px',
                                textAlign: 'center',
                                fontWeight: '800',
                                color: '#065f46',
                              }}
                            >
                              {computeFinalGrade(sub)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {editingStudent && encoderSubTab === 'backpage' && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '18px',
                        border: '1px solid #d1fae5',
                        borderRadius: '12px',
                        padding: '16px',
                        background: '#f8faf9',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontWeight: '800',
                            fontSize: '12px',
                            color: '#065f46',
                            marginBottom: '8px',
                          }}
                        >
                          1. ATTENDANCE RECORD (Jun – Apr)
                        </div>
                        <div style={{ overflowX: 'auto' }}>
                          <table
                            style={{
                              width: '100%',
                              borderCollapse: 'collapse',
                              fontSize: '11px',
                              background: 'white',
                            }}
                          >
                            <thead>
                              <tr
                                style={{
                                  background: '#065f46',
                                  color: 'white',
                                }}
                              >
                                <th
                                  style={{
                                    border: '1px solid #065f46',
                                    padding: '6px',
                                    textAlign: 'left',
                                  }}
                                >
                                  Month
                                </th>
                                {MONTHS.map((m) => (
                                  <th
                                    key={m}
                                    style={{
                                      border: '1px solid #065f46',
                                      padding: '5px 3px',
                                    }}
                                  >
                                    {m}
                                  </th>
                                ))}
                                <th
                                  style={{
                                    border: '1px solid #065f46',
                                    padding: '5px 6px',
                                  }}
                                >
                                  Total
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                {
                                  key: 'classDays',
                                  label: 'No. of Class Days',
                                },
                                {
                                  key: 'daysPresent',
                                  label: 'No. of Days Present',
                                },
                                {
                                  key: 'daysAbsent',
                                  label: 'No. of Days Absent',
                                },
                              ].map((row) => (
                                <tr key={row.key}>
                                  <td
                                    style={{
                                      border: '1px solid #cbd5e1',
                                      padding: '6px',
                                      fontWeight: '600',
                                    }}
                                  >
                                    {row.label}
                                  </td>
                                  {MONTHS.map((m) => (
                                    <td
                                      key={m}
                                      style={{
                                        border: '1px solid #cbd5e1',
                                        padding: '3px',
                                        textAlign: 'center',
                                      }}
                                    >
                                      <input
                                        type="number"
                                        min="0"
                                        max="31"
                                        value={
                                          editingStudent.backPage.attendance[
                                            row.key
                                          ][m]
                                        }
                                        onChange={(e) =>
                                          handleAttendanceChange(
                                            editingStudent.lrn,
                                            row.key,
                                            m,
                                            e.target.value
                                          )
                                        }
                                        onBlur={() => flushCloudQueueNow()}
                                        style={{
                                          width: '38px',
                                          padding: '3px',
                                          textAlign: 'center',
                                          borderRadius: '4px',
                                          border: '1px solid #cbd5e1',
                                          fontSize: '11px',
                                        }}
                                      />
                                    </td>
                                  ))}
                                  <td
                                    style={{
                                      border: '1px solid #cbd5e1',
                                      padding: '6px',
                                      textAlign: 'center',
                                      fontWeight: '800',
                                      color: '#065f46',
                                    }}
                                  >
                                    {sumMonthMap(
                                      editingStudent.backPage.attendance[
                                        row.key
                                      ]
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div>
                        <div
                          style={{
                            fontWeight: '800',
                            fontSize: '12px',
                            color: '#065f46',
                            marginBottom: '8px',
                          }}
                        >
                          2. TEACHER&apos;S COMMENTS / REMARKS (Term 1 – 3)
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns:
                              'repeat(auto-fit, minmax(220px, 1fr))',
                            gap: '10px',
                          }}
                        >
                          {[
                            { key: 'term1', label: 'Term 1' },
                            { key: 'term2', label: 'Term 2' },
                            { key: 'term3', label: 'Term 3' },
                          ].map((t) => (
                            <div key={t.key}>
                              <label
                                style={{
                                  display: 'block',
                                  fontSize: '11px',
                                  fontWeight: '700',
                                  marginBottom: '4px',
                                }}
                              >
                                {t.label}
                              </label>
                              <textarea
                                rows={3}
                                value={editingStudent.backPage.comments[t.key]}
                                onChange={(e) =>
                                  handleBackPageFieldChange(
                                    editingStudent.lrn,
                                    'comments',
                                    t.key,
                                    e.target.value
                                  )
                                }
                                onBlur={() => flushCloudQueueNow()}
                                placeholder={`Remarks for ${t.label}...`}
                                style={{
                                  width: '100%',
                                  padding: '8px',
                                  borderRadius: '8px',
                                  border: '1px solid #cbd5e1',
                                  boxSizing: 'border-box',
                                  fontSize: '12px',
                                  background: 'white',
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div
                          style={{
                            fontWeight: '800',
                            fontSize: '12px',
                            color: '#065f46',
                            marginBottom: '8px',
                          }}
                        >
                          3. PARENTS / GUARDIAN&apos;S SIGNATURE (Term 1 – 3)
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns:
                              'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '10px',
                          }}
                        >
                          {[
                            { key: 'term1', label: 'Term 1 Signature / Name' },
                            { key: 'term2', label: 'Term 2 Signature / Name' },
                            { key: 'term3', label: 'Term 3 Signature / Name' },
                          ].map((p) => (
                            <div key={p.key}>
                              <label
                                style={{
                                  display: 'block',
                                  fontSize: '11px',
                                  fontWeight: '700',
                                  marginBottom: '4px',
                                }}
                              >
                                {p.label}
                              </label>
                              <input
                                value={
                                  editingStudent.backPage.parentSignatures[
                                    p.key
                                  ]
                                }
                                onChange={(e) =>
                                  handleBackPageFieldChange(
                                    editingStudent.lrn,
                                    'parentSignatures',
                                    p.key,
                                    e.target.value
                                  )
                                }
                                onBlur={() => flushCloudQueueNow()}
                                placeholder="Optional signature / guardian name"
                                style={{
                                  width: '100%',
                                  padding: '8px',
                                  borderRadius: '8px',
                                  border: '1px solid #cbd5e1',
                                  boxSizing: 'border-box',
                                  fontSize: '12px',
                                  background: 'white',
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div
                          style={{
                            fontWeight: '800',
                            fontSize: '12px',
                            color: '#065f46',
                            marginBottom: '8px',
                          }}
                        >
                          4. CERTIFICATE OF TRANSFER &amp; CANCELLATION
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns:
                              'repeat(auto-fit, minmax(210px, 1fr))',
                            gap: '10px',
                          }}
                        >
                          <div>
                            <label
                              style={{
                                display: 'block',
                                fontSize: '11px',
                                fontWeight: '700',
                                marginBottom: '4px',
                              }}
                            >
                              Admitted to Grade
                            </label>
                            <input
                              value={
                                editingStudent.backPage.transfer.admittedToGrade
                              }
                              onChange={(e) =>
                                handleBackPageFieldChange(
                                  editingStudent.lrn,
                                  'transfer',
                                  'admittedToGrade',
                                  e.target.value
                                )
                              }
                              onBlur={() => flushCloudQueueNow()}
                              style={{
                                width: '100%',
                                padding: '8px',
                                borderRadius: '8px',
                                border: '1px solid #cbd5e1',
                                boxSizing: 'border-box',
                                fontSize: '12px',
                                background: 'white',
                              }}
                            />
                          </div>

                          <div>
                            <label
                              style={{
                                display: 'block',
                                fontSize: '11px',
                                fontWeight: '700',
                                marginBottom: '4px',
                              }}
                            >
                              Eligible for Admission to Grade
                            </label>
                            <input
                              value={
                                editingStudent.backPage.transfer
                                  .eligibleForGrade
                              }
                              onChange={(e) =>
                                handleBackPageFieldChange(
                                  editingStudent.lrn,
                                  'transfer',
                                  'eligibleForGrade',
                                  e.target.value
                                )
                              }
                              onBlur={() => flushCloudQueueNow()}
                              style={{
                                width: '100%',
                                padding: '8px',
                                borderRadius: '8px',
                                border: '1px solid #cbd5e1',
                                boxSizing: 'border-box',
                                fontSize: '12px',
                                background: 'white',
                              }}
                            />
                          </div>

                          <div>
                            <label
                              style={{
                                display: 'block',
                                fontSize: '11px',
                                fontWeight: '700',
                                marginBottom: '4px',
                              }}
                            >
                              Adviser Name
                            </label>
                            <input
                              value={
                                editingStudent.backPage.transfer.adviserName
                              }
                              onChange={(e) =>
                                handleBackPageFieldChange(
                                  editingStudent.lrn,
                                  'transfer',
                                  'adviserName',
                                  e.target.value
                                )
                              }
                              onBlur={() => flushCloudQueueNow()}
                              style={{
                                width: '100%',
                                padding: '8px',
                                borderRadius: '8px',
                                border: '1px solid #cbd5e1',
                                boxSizing: 'border-box',
                                fontSize: '12px',
                                background: 'white',
                              }}
                            />
                          </div>

                          <div>
                            <label
                              style={{
                                display: 'block',
                                fontSize: '11px',
                                fontWeight: '700',
                                marginBottom: '4px',
                              }}
                            >
                              School Head Name
                            </label>
                            <input
                              value={
                                editingStudent.backPage.transfer.schoolHeadName
                              }
                              onChange={(e) =>
                                handleBackPageFieldChange(
                                  editingStudent.lrn,
                                  'transfer',
                                  'schoolHeadName',
                                  e.target.value
                                )
                              }
                              onBlur={() => flushCloudQueueNow()}
                              style={{
                                width: '100%',
                                padding: '8px',
                                borderRadius: '8px',
                                border: '1px solid #cbd5e1',
                                boxSizing: 'border-box',
                                fontSize: '12px',
                                background: 'white',
                              }}
                            />
                          </div>

                          <div>
                            <label
                              style={{
                                display: 'block',
                                fontSize: '11px',
                                fontWeight: '700',
                                marginBottom: '4px',
                              }}
                            >
                              Admitted in (Cancellation)
                            </label>
                            <input
                              value={
                                editingStudent.backPage.transfer.admittedIn
                              }
                              onChange={(e) =>
                                handleBackPageFieldChange(
                                  editingStudent.lrn,
                                  'transfer',
                                  'admittedIn',
                                  e.target.value
                                )
                              }
                              onBlur={() => flushCloudQueueNow()}
                              style={{
                                width: '100%',
                                padding: '8px',
                                borderRadius: '8px',
                                border: '1px solid #cbd5e1',
                                boxSizing: 'border-box',
                                fontSize: '12px',
                                background: 'white',
                              }}
                            />
                          </div>

                          <div>
                            <label
                              style={{
                                display: 'block',
                                fontSize: '11px',
                                fontWeight: '700',
                                marginBottom: '4px',
                              }}
                            >
                              Date (Cancellation)
                            </label>
                            <input
                              value={
                                editingStudent.backPage.transfer
                                  .cancellationDate
                              }
                              onChange={(e) =>
                                handleBackPageFieldChange(
                                  editingStudent.lrn,
                                  'transfer',
                                  'cancellationDate',
                                  e.target.value
                                )
                              }
                              onBlur={() => flushCloudQueueNow()}
                              placeholder="e.g. June 15, 2026"
                              style={{
                                width: '100%',
                                padding: '8px',
                                borderRadius: '8px',
                                border: '1px solid #cbd5e1',
                                boxSizing: 'border-box',
                                fontSize: '12px',
                                background: 'white',
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      <footer
        style={{
          background: '#f8faf9',
          borderTop: '1px solid #e2e8f0',
          padding: '14px 24px',
          textAlign: 'center',
          fontSize: '12px',
          color: '#64748b',
          lineHeight: '1.6',
        }}
      >
        <div>COPYRIGHT ©2026. ALL RIGHTS RESERVED.</div>
        <div>Learner Portal • West Tabacal Region National High School</div>
      </footer>
    </div>
  );
}

export default App;
