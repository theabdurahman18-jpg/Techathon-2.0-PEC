/**
 * TECHATHON X 2.0 — Google Sheet Entry Pass Verification Web App
 *
 * Deploy inside your Google Sheet:
 *   Extensions -> Apps Script -> paste this file -> Deploy -> New deployment
 *   Type: Web app | Execute as: Me | Who has access: Anyone
 *
 * Then copy the Web App URL into:
 *   src/config/content.js -> EVENT_INFO.passVerificationEndpoint
 *   (or set VITE_PASS_VERIFICATION_URL in .env)
 */

const TARGET_SHEET_GID = 1556703749;

const HEADER_ALIASES = {
  squadName: [
    'squad name',
    'team name',
    'squad',
    'team',
    'name of the squad',
    'name of the team',
  ],
  leaderName: [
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
    'email',
    'email address',
    'leader email',
    'registered email',
    'e-mail',
    'mail',
  ],
  phone: [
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
    'domain',
    'track',
    'mission',
    'mission domain',
    'category',
    'selected domain',
  ],
  memberCount: [
    'member count',
    'squad size',
    'team size',
    'members',
    'number of members',
    'no of members',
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

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getTargetSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() === TARGET_SHEET_GID) {
      return sheets[i];
    }
  }
  return sheets[0];
}

function buildColumnMap(headers) {
  var map = {};
  var normalizedHeaders = headers.map(function (h) {
    return normalizeText(h);
  });

  Object.keys(HEADER_ALIASES).forEach(function (field) {
    var aliases = HEADER_ALIASES[field];
    for (var i = 0; i < normalizedHeaders.length; i++) {
      if (aliases.indexOf(normalizedHeaders[i]) !== -1) {
        map[field] = i;
        return;
      }
    }
    for (var j = 0; j < normalizedHeaders.length; j++) {
      for (var k = 0; k < aliases.length; k++) {
        if (normalizedHeaders[j].indexOf(aliases[k]) !== -1) {
          map[field] = j;
          return;
        }
      }
    }
  });

  return map;
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: 'TECHATHON X 2.0 Entry Pass Verification',
    sheetGid: TARGET_SHEET_GID,
  });
}

function doPost(e) {
  try {
    var rawBody = (e && e.postData && e.postData.contents) || '{}';
    var input = JSON.parse(rawBody);

    var submittedEmail = normalizeText(input.email);
    var submittedSquad = normalizeText(input.squadName);
    var submittedLeader = normalizeText(input.leaderName);
    var submittedPhone = normalizePhone(input.phone);

    if (!submittedEmail || !submittedSquad || !submittedLeader) {
      return jsonResponse({
        ok: true,
        verified: false,
        eligible: false,
        message:
          'Please provide Squad Name, Squad Leader Name, and Registered Email to verify.',
      });
    }

    var sheet = getTargetSheet();
    var values = sheet.getDataRange().getValues();
    if (!values || values.length < 2) {
      return jsonResponse({
        ok: true,
        verified: false,
        eligible: false,
        message: 'No registration records found in the connected Google Sheet.',
      });
    }

    var col = buildColumnMap(values[0]);
    if (col.email === undefined) {
      return jsonResponse({
        ok: false,
        verified: false,
        eligible: false,
        message:
          'Google Sheet is missing an Email column. Please check the sheet headers.',
      });
    }

    var matchedRow = null;
    for (var r = 1; r < values.length; r++) {
      var row = values[r];
      var rowEmail = normalizeText(row[col.email]);
      if (rowEmail && rowEmail === submittedEmail) {
        matchedRow = { index: r + 1, data: row };
        break;
      }
    }

    if (!matchedRow) {
      return jsonResponse({
        ok: true,
        verified: false,
        eligible: false,
        message:
          'No matching registration was found for this email in the Google Form responses.',
      });
    }

    var rowData = matchedRow.data;

    if (col.squadName !== undefined) {
      var sheetSquad = normalizeText(rowData[col.squadName]);
      if (sheetSquad !== submittedSquad) {
        return jsonResponse({
          ok: true,
          verified: false,
          eligible: false,
          message:
            'Squad Name does not match our Google Form record for this email.',
        });
      }
    }

    if (col.leaderName !== undefined) {
      var sheetLeader = normalizeText(rowData[col.leaderName]);
      if (sheetLeader !== submittedLeader) {
        return jsonResponse({
          ok: true,
          verified: false,
          eligible: false,
          message:
            'Squad Leader Name does not match our Google Form record for this email.',
        });
      }
    }

    if (submittedPhone && col.phone !== undefined) {
      var sheetPhone = normalizePhone(rowData[col.phone]);
      if (sheetPhone && sheetPhone !== submittedPhone) {
        return jsonResponse({
          ok: true,
          verified: false,
          eligible: false,
          message:
            'Phone number does not match our Google Form record for this email.',
        });
      }
    }

    if (col.eligibility !== undefined) {
      var rawStatus = normalizeText(rowData[col.eligibility]);
      if (!rawStatus || INELIGIBLE_VALUES.has(rawStatus) || !ELIGIBLE_VALUES.has(rawStatus)) {
        return jsonResponse({
          ok: true,
          verified: false,
          eligible: false,
          message:
            'Your registration was found, but it is not marked as eligible/approved yet.',
        });
      }
    }

    var squadOut =
      col.squadName !== undefined
        ? String(rowData[col.squadName]).trim()
        : String(input.squadName).trim();
    var leaderOut =
      col.leaderName !== undefined
        ? String(rowData[col.leaderName]).trim()
        : String(input.leaderName).trim();
    var domainOut =
      col.domain !== undefined && rowData[col.domain]
        ? String(rowData[col.domain]).trim()
        : String(input.domain || '').trim();
    var membersOut =
      col.memberCount !== undefined && rowData[col.memberCount]
        ? String(rowData[col.memberCount]).trim()
        : String(input.memberCount || '4').trim();

    return jsonResponse({
      ok: true,
      verified: true,
      eligible: true,
      message: 'Registration verified! Your official entry pass is unlocked.',
      record: {
        passId: 'TX2-' + String(matchedRow.index).padStart(4, '0'),
        squadName: squadOut,
        leaderName: leaderOut,
        email: String(rowData[col.email]).trim(),
        domain: domainOut,
        memberCount: membersOut,
      },
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      verified: false,
      eligible: false,
      message: 'Verification error: ' + (err && err.message ? err.message : 'Unknown error'),
    });
  }
}
