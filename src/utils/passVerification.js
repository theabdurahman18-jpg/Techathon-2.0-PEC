import { EVENT_INFO } from '../config/content.js';

const HEADER_ALIASES = {
  squadName: [
    'team name',
    'squad name',
    'squad',
    'team',
    'name of the squad',
    'name of the team',
  ],
  leaderName: [
    'lead name',
    'leader name',
    'squad leader',
    'squad leader name',
    'team leader',
    'team leader name',
    'leader',
    'participant name',
    'full name',
    'name',
  ],
  email: [
    'email address',
    'email id',
    'email',
    'leader email',
    'registered email',
    'e-mail',
    'mail',
  ],
  phone: [
    'phone no.',
    'phone no',
    'phone',
    'phone number',
    'mobile',
    'mobile number',
    'contact',
    'contact number',
    'whatsapp',
    'whatsapp number',
  ],
  domain: [
    'domains',
    'domain',
    'track',
    'mission',
    'mission domain',
    'category',
    'selected domain',
  ],
  memberCount: [
    'no of team members',
    'member count',
    'squad size',
    'team size',
    'members',
    'number of members',
    'no. of members',
  ],
  eligibility: [
    'eligible',
    'eligibility',
    'status',
    'verified',
    'approval',
    'approved',
    'payment status',
    'pass status',
  ],
  teamCode: [
    'team code',
    'team_code',
    'teamcode',
    'code',
    'pass id',
  ],
};

const ELIGIBLE_VALUES = new Set([
  'yes',
  'true',
  'verified',
  'approved',
  'eligible',
  'paid',
  'confirmed',
  'accepted',
  '1',
]);

const INELIGIBLE_VALUES = new Set([
  'no',
  'false',
  'rejected',
  'ineligible',
  'pending',
  'unpaid',
  'declined',
  'cancelled',
  'canceled',
  '0',
]);

function normalizeText(value) {
  return String(value == null ? '' : value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function normalizePhone(value) {
  const digits = String(value == null ? '' : value).replace(/\D/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
}

/**
 * Parses an RFC-4180 CSV string into a 2D array of cell strings.
 */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((r) => r.some((c) => String(c).trim() !== ''));
}

function buildColumnMap(headers) {
  const normalized = headers.map((h) => normalizeText(h));
  const map = { emailIndices: [] };

  // Collect all email columns for the squad leader (e.g., "Email Address" and first "EMAIL ID")
  // Stop collecting duplicate "EMAIL ID" columns once we hit TEAM MEMBER 1+
  const memberStartIdx = normalized.findIndex((h) => h.startsWith('team member'));
  const leaderScanLimit = memberStartIdx === -1 ? normalized.length : memberStartIdx;

  for (let i = 0; i < leaderScanLimit; i++) {
    if (HEADER_ALIASES.email.includes(normalized[i])) {
      map.emailIndices.push(i);
    }
  }

  for (const field of ['squadName', 'leaderName', 'phone', 'domain', 'memberCount', 'eligibility']) {
    const aliases = HEADER_ALIASES[field];
    const exactIdx = normalized.findIndex((h) => aliases.includes(h));
    if (exactIdx !== -1) {
      map[field] = exactIdx;
      continue;
    }
    const partialIdx = normalized.findIndex((h) => aliases.some((a) => h.includes(a)));
    if (partialIdx !== -1) {
      map[field] = partialIdx;
    }
  }

  return map;
}

export function verifyAgainstSheetRows(
  rows,
  { squadName, leaderName, email, phone, domain, memberCount }
) {
  const submittedSquad = normalizeText(squadName);
  const submittedLeader = normalizeText(leaderName);
  const submittedEmail = normalizeText(email);
  const submittedPhone = normalizePhone(phone);

  if (!submittedSquad || !submittedLeader || !submittedEmail) {
    return {
      verified: false,
      eligible: false,
      message: 'Please enter Squad Name, Squad Leader Name, and Registered Email.',
    };
  }

  if (!rows || rows.length < 2) {
    return {
      verified: false,
      eligible: false,
      message:
        'No Google Form responses were found in the connected Google Sheet yet. Please submit the registration form first.',
    };
  }

  const col = buildColumnMap(rows[0]);
  if (col.emailIndices.length === 0) {
    return {
      verified: false,
      eligible: false,
      message: 'Connected Google Sheet is missing an Email column.',
    };
  }

  let matchedRow = null;
  let matchedEmail = '';
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    for (const idx of col.emailIndices) {
      const cellEmail = normalizeText(row[idx]);
      if (cellEmail && cellEmail === submittedEmail) {
        matchedRow = { index: r + 1, data: row };
        matchedEmail = String(row[idx]).trim();
        break;
      }
    }
    if (matchedRow) break;
  }

  if (!matchedRow) {
    return {
      verified: false,
      eligible: false,
      message:
        'No matching registration was found for this email in the connected Google Sheet.',
    };
  }

  const rowData = matchedRow.data;

  if (col.squadName !== undefined) {
    const sheetSquad = normalizeText(rowData[col.squadName]);
    if (sheetSquad !== submittedSquad) {
      return {
        verified: false,
        eligible: false,
        message: 'Squad Name does not match our Google Form record for this email.',
      };
    }
  }

  if (col.leaderName !== undefined) {
    const sheetLeader = normalizeText(rowData[col.leaderName]);
    if (sheetLeader !== submittedLeader) {
      return {
        verified: false,
        eligible: false,
        message: 'Squad Leader Name does not match our Google Form record for this email.',
      };
    }
  }

  if (submittedPhone && col.phone !== undefined) {
    const sheetPhone = normalizePhone(rowData[col.phone]);
    if (sheetPhone && sheetPhone !== submittedPhone) {
      return {
        verified: false,
        eligible: false,
        message: 'Phone number does not match our Google Form record for this email.',
      };
    }
  }

  if (col.eligibility !== undefined) {
    const rawStatus = normalizeText(rowData[col.eligibility]);
    if (!rawStatus || INELIGIBLE_VALUES.has(rawStatus) || !ELIGIBLE_VALUES.has(rawStatus)) {
      return {
        verified: false,
        eligible: false,
        message:
          'Your registration was found, but it is not marked as eligible/approved yet.',
      };
    }
  }

  const squadOut =
    col.squadName !== undefined && rowData[col.squadName]
      ? String(rowData[col.squadName]).trim()
      : String(squadName).trim();
  const leaderOut =
    col.leaderName !== undefined && rowData[col.leaderName]
      ? String(rowData[col.leaderName]).trim()
      : String(leaderName).trim();
  const domainOut =
    col.domain !== undefined && rowData[col.domain]
      ? String(rowData[col.domain]).trim()
      : String(domain || '').trim();
  const membersOut =
    col.memberCount !== undefined && rowData[col.memberCount]
      ? String(rowData[col.memberCount]).trim()
      : String(memberCount || '4').trim();
  const teamCodeOut =
    col.teamCode !== undefined && rowData[col.teamCode]
      ? String(rowData[col.teamCode]).trim()
      : `TX2-${String(matchedRow.index).padStart(4, '0')}`;

  return {
    verified: true,
    eligible: true,
    message: 'Registration verified! Your official entry pass is unlocked.',
    record: {
      passId: teamCodeOut,
      teamCode: teamCodeOut,
      squadName: squadOut,
      leaderName: leaderOut,
      email: matchedEmail,
      domain: domainOut,
      memberCount: membersOut,
    },
  };
}

export function getPassVerificationEndpoint() {
  const envUrl = import.meta.env?.VITE_PASS_VERIFICATION_URL;
  return (envUrl || EVENT_INFO.passVerificationEndpoint || '').trim();
}

/**
 * Verifies a participant's submitted details against the connected Google Sheet.
 * Uses the Apps Script endpoint if configured; otherwise reads the shared Google Sheet CSV directly.
 */
export async function verifyParticipantPass(payload) {
  const endpoint = getPassVerificationEndpoint();
  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Verification service returned HTTP ${response.status}`);
    }

    const data = await response.json();
    return {
      verified: Boolean(data?.verified && data?.eligible),
      eligible: Boolean(data?.eligible),
      message:
        data?.message ||
        (data?.verified
          ? 'Verified! Entry pass unlocked.'
          : 'Details did not match our Google Sheet records.'),
      record: data?.record || null,
    };
  }

  const csvUrl = (EVENT_INFO.googleSheetCsvUrl || '').trim();
  if (!csvUrl) {
    return {
      verified: false,
      eligible: false,
      message: 'Google Sheet connection URL is not configured.',
    };
  }

  const response = await fetch(csvUrl, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Unable to read Google Sheet (HTTP ${response.status})`);
  }

  const csvText = await response.text();
  const rows = parseCsv(csvText);
  return verifyAgainstSheetRows(rows, payload);
}
