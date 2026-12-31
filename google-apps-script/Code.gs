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
    'lead name',
    'team lead name',
    'squad lead name',
    'team lead',
    'squad lead',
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
    var teamCodeOut =
      col.teamCode !== undefined && rowData[col.teamCode]
        ? String(rowData[col.teamCode]).trim()
        : 'TX2-' + String(matchedRow.index).padStart(4, '0');

    return jsonResponse({
      ok: true,
      verified: true,
      eligible: true,
      message: 'Registration verified! Your official entry pass is unlocked.',
      record: {
        passId: teamCodeOut,
        teamCode: teamCodeOut,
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

function tryGetDomainAbbreviation(domain) {
  var d = normalizeText(domain);
  if (d.indexOf('artificial intelligence') !== -1 || d === 'ai') return 'AI';
  if (d.indexOf('ar / vr') !== -1 || d.indexOf('ar/vr') !== -1 || d === 'arvr') return 'ARVR';
  if (d.indexOf('sustainab') !== -1) return 'SB';
  if (d.indexOf('fintech') !== -1 || d.indexOf('fin-tech') !== -1) return 'FT';
  if (d.indexOf('open innovation') !== -1) return 'OI';
  if (d.indexOf('health') !== -1) return 'HC';
  return '';
}

function getDomainAbbreviation(domain) {
  var abbr = tryGetDomainAbbreviation(domain);
  if (abbr) return abbr;
  throw new Error('Unrecognized domain for Team Code generation: "' + String(domain || '') + '"');
}

function getOrAssignTeamCode(sheet, rowIndex, domain) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var lastCol = sheet.getLastColumn();
    var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    var col = buildColumnMap(headers);
    var teamCodeColIdx = col.teamCode;

    if (teamCodeColIdx === undefined) {
      sheet.insertColumnBefore(1);
      teamCodeColIdx = 0;
      sheet.getRange(1, 1).setValue('Team Code');
      SpreadsheetApp.flush();
    }

    var existingCell = sheet.getRange(rowIndex, teamCodeColIdx + 1);
    var existingVal = String(existingCell.getValue() || '').trim();
    if (existingVal) {
      return existingVal;
    }

    var lastRow = sheet.getLastRow();
    var maxSeq = 0;
    if (lastRow >= 2) {
      var codeValues = sheet.getRange(2, teamCodeColIdx + 1, lastRow - 1, 1).getValues();
      for (var i = 0; i < codeValues.length; i++) {
        var val = String(codeValues[i][0] || '').trim();
        var match = val.match(/^TX2\.0[-:]\s*(\d+)-/i);
        if (match) {
          var num = parseInt(match[1], 10);
          if (!isNaN(num) && num > maxSeq) {
            maxSeq = num;
          }
        }
      }
    }

    var props = PropertiesService.getScriptProperties();
    var storedSeq = parseInt(props.getProperty('LAST_TEAM_CODE_SEQ') || '0', 10);
    if (isNaN(storedSeq)) storedSeq = 0;

    var nextSeq = Math.max(maxSeq, storedSeq) + 1;
    props.setProperty('LAST_TEAM_CODE_SEQ', String(nextSeq));

    var seqStr = String(nextSeq).padStart(2, '0');
    var abbr = getDomainAbbreviation(domain);
    var teamCode = 'TX2.0-' + seqStr + '-' + abbr;

    existingCell.setValue(teamCode);
    SpreadsheetApp.flush();
    return teamCode;
  } finally {
    lock.releaseLock();
  }
}

function resetTeamCodeSequence() {
  PropertiesService.getScriptProperties().setProperty('LAST_TEAM_CODE_SEQ', '0');
}

/**
 * Automatic Confirmation Email on Google Form Submit
 *
 * Setup (one-time in Google Sheets -> Extensions -> Apps Script -> Triggers):
 *   1. Click "Add Trigger"
 *   2. Function: sendRegistrationConfirmationOnSubmit
 *   3. Event source: From spreadsheet
 *   4. Event type: On form submit
 */
function sendRegistrationConfirmationOnSubmit(e) {
  var sheet = getTargetSheet();
  var rowIndex = e && e.range ? e.range.getRow() : sheet.getLastRow();
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var rowValues = sheet.getRange(rowIndex, 1, 1, sheet.getLastColumn()).getValues()[0];

  var normalizedHeaders = headers.map(function (h) {
    return normalizeText(h);
  });

  // Collect leader/form email columns (stop before TEAM MEMBER 1)
  var memberStartIdx = -1;
  for (var i = 0; i < normalizedHeaders.length; i++) {
    if (normalizedHeaders[i].indexOf('team member') === 0) {
      memberStartIdx = i;
      break;
    }
  }
  var scanLimit = memberStartIdx === -1 ? normalizedHeaders.length : memberStartIdx;

  var recipients = [];
  for (var j = 0; j < scanLimit; j++) {
    var hdr = normalizedHeaders[j];
    if (
      HEADER_ALIASES.email.indexOf(hdr) !== -1 ||
      hdr.indexOf('email') !== -1 ||
      hdr.indexOf('e-mail') !== -1
    ) {
      var addr = String(rowValues[j] || '').trim();
      if (addr && addr.indexOf('@') !== -1 && recipients.indexOf(addr.toLowerCase()) === -1) {
        recipients.push(addr.toLowerCase());
      }
    }
  }

  var col = buildColumnMap(headers);
  if (recipients.length === 0 && col.email !== undefined) {
    var fallbackAddr = String(rowValues[col.email] || '').trim();
    if (fallbackAddr && fallbackAddr.indexOf('@') !== -1) {
      recipients.push(fallbackAddr.toLowerCase());
    }
  }
  if (recipients.length === 0) {
    for (var k = 0; k < rowValues.length; k++) {
      var anyAddr = String(rowValues[k] || '').trim();
      if (anyAddr && anyAddr.indexOf('@') !== -1) {
        recipients.push(anyAddr.toLowerCase());
        break;
      }
    }
  }

  var squadName =
    col.squadName !== undefined && rowValues[col.squadName]
      ? String(rowValues[col.squadName]).trim()
      : 'Your Squad';
  var leaderName =
    col.leaderName !== undefined && rowValues[col.leaderName]
      ? String(rowValues[col.leaderName]).trim()
      : 'Team Lead';
  var domain =
    col.domain !== undefined && rowValues[col.domain]
      ? String(rowValues[col.domain]).trim()
      : '';
  if (!tryGetDomainAbbreviation(domain)) {
    for (var dIdx = 0; dIdx < rowValues.length; dIdx++) {
      var candidateDomain = String(rowValues[dIdx] || '').trim();
      if (tryGetDomainAbbreviation(candidateDomain)) {
        domain = candidateDomain;
        break;
      }
    }
  }
  if (!domain) domain = 'Selected Domain';
  var teamCode = getOrAssignTeamCode(sheet, rowIndex, domain);

  if (recipients.length === 0) {
    Logger.log('sendRegistrationConfirmationOnSubmit: No recipient email found for row ' + rowIndex);
    return;
  }
  var primaryEmail = recipients[0];
  var passUrl =
    'https://techathon-2-0-pec.vercel.app/?squad=' +
    encodeURIComponent(squadName) +
    '&leader=' +
    encodeURIComponent(leaderName) +
    '&email=' +
    encodeURIComponent(primaryEmail) +
    '&domain=' +
    encodeURIComponent(domain) +
    '#squad-pass';

  var greetingName = /^\d+$/.test(leaderName) ? leaderName + ' members' : leaderName;
  var subject = 'TECHATHON X 2.0 — Registration Confirmed (' + squadName + ' | ' + teamCode + ')';
  var body =
    'Dear ' +
    greetingName +
    ',\n\n' +
    'Greetings from the TECHATHON X 2.0 Organizing Committee!\n\n' +
    'Congratulations! 🎉\n\n' +
    "We are pleased to inform you that your team's registration for TECHATHON X 2.0, a 24-Hour National-Level Hackathon organized by the Department of Artificial Intelligence and Data Science, Prathyusha Engineering College, has been successfully confirmed.\n\n" +
    'Registration Details\n\n' +
    'Team Code: ' + teamCode + '\n\n' +
    'Team Name: ' + squadName + '\n\n' +
    'Team Leader: ' + leaderName + '\n\n' +
    'Selected Domain: ' + domain + '\n\n' +
    'Event: TECHATHON X 2.0\n\n' +
    'Generate Your Squad Entry Pass: ' + passUrl + '\n\n' +
    'Registration Verification & Entry Pass\n\n' +
    'All registered teams are requested to visit the official TECHATHON X 2.0 website and navigate to the Squad Pass Studio section.\n\n' +
    'Through this section, you can:\n\n' +
    "- Verify your team's registration details.\n" +
    '- Confirm your selected domain and team information.\n' +
    '- Generate your official hackathon entry pass.\n\n' +
    'Official Website: https://techathon-2-0-pec.vercel.app\n\n' +
    'Important Instructions\n\n' +
    '1. Verify that all team details are correct.\n' +
    '2. Generate your official entry pass through the website.\n' +
    '3. Keep your entry pass ready for the event.\n' +
    '4. Stay connected with official communication channels for further updates.\n\n' +
    'We look forward to welcoming your team to TECHATHON X 2.0!\n\n' +
    'Get ready to innovate, collaborate and build something extraordinary. Wishing your team the very best! 🚀\n\n' +
    'Best Regards,\n\n' +
    'TECHATHON X 2.0 Organizing Committee\n' +
    'Department of Artificial Intelligence and Data Science\n' +
    'Prathyusha Engineering College';

  var escapeHtml = function (str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  var htmlBody =
    '<div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937;">' +
    '<p>Dear ' + escapeHtml(greetingName) + ',</p>' +
    '<p>Greetings from the TECHATHON X 2.0 Organizing Committee!</p>' +
    '<p><strong>Congratulations! 🎉</strong></p>' +
    "<p>We are pleased to inform you that your team's registration for <strong>TECHATHON X 2.0</strong>, a 24-Hour National-Level Hackathon organized by the Department of Artificial Intelligence and Data Science, Prathyusha Engineering College, has been successfully confirmed.</p>" +
    '<h3 style="margin-bottom:8px;">Registration Details</h3>' +
    '<p style="margin:4px 0;"><strong>Team Code:</strong> ' + escapeHtml(teamCode) + '</p>' +
    '<p style="margin:4px 0;"><strong>Team Name:</strong> ' + escapeHtml(squadName) + '</p>' +
    '<p style="margin:4px 0;"><strong>Team Leader:</strong> ' + escapeHtml(leaderName) + '</p>' +
    '<p style="margin:4px 0;"><strong>Selected Domain:</strong> ' + escapeHtml(domain) + '</p>' +
    '<p style="margin:4px 0;"><strong>Event:</strong> TECHATHON X 2.0</p>' +
    '<p style="margin:18px 0;">' +
    '<a href="' + escapeHtml(passUrl) + '" style="display:inline-block;background:#ea580c;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px;">Generate Your Squad Entry Pass</a>' +
    '</p>' +
    '<h3 style="margin-bottom:8px;">Registration Verification &amp; Entry Pass</h3>' +
    '<p>All registered teams are requested to visit the official TECHATHON X 2.0 website and navigate to the Squad Pass Studio section.</p>' +
    '<p>Through this section, you can:</p>' +
    '<ul>' +
    "<li>Verify your team's registration details.</li>" +
    '<li>Confirm your selected domain and team information.</li>' +
    '<li>Generate your official hackathon entry pass.</li>' +
    '</ul>' +
    '<p><strong>Official Website:</strong> <a href="https://techathon-2-0-pec.vercel.app">https://techathon-2-0-pec.vercel.app</a></p>' +
    '<h3 style="margin-bottom:8px;">Important Instructions</h3>' +
    '<ol>' +
    '<li>Verify that all team details are correct.</li>' +
    '<li>Generate your official entry pass through the website.</li>' +
    '<li>Keep your entry pass ready for the event.</li>' +
    '<li>Stay connected with official communication channels for further updates.</li>' +
    '</ol>' +
    '<p>We look forward to welcoming your team to TECHATHON X 2.0!</p>' +
    '<p>Get ready to innovate, collaborate and build something extraordinary. Wishing your team the very best! 🚀</p>' +
    '<p>Best Regards,<br><strong>TECHATHON X 2.0 Organizing Committee</strong><br>Department of Artificial Intelligence and Data Science<br>Prathyusha Engineering College</p>' +
    '</div>';

  recipients.forEach(function (email) {
    MailApp.sendEmail({
      to: email,
      subject: subject,
      body: body,
      htmlBody: htmlBody,
    });
  });
}
