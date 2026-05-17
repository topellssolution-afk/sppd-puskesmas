/**
 * SPPD Kabupaten Minahasa Tenggara
 * Pastikan script ini terikat dengan Google Sheet (Extensions > Apps Script)
 * atau ganti SpreadsheetApp.getActiveSpreadsheet() dengan SpreadsheetApp.openById('YOUR_SHEET_ID')
 */

const SHEET_NAME = 'Data_SPPD';

function doGet(e) {
  // Mengecek apakah ada parameter print
  if (e.parameter.action === 'print' && e.parameter.id) {
    var template = HtmlService.createTemplateFromFile('Print');
    template.sppdId = e.parameter.id;
    return template.evaluate()
      .setTitle('Cetak SPPD - Minahasa Tenggara')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }

  // Default: Tampilkan halaman index
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Sistem Informasi SPPD Minahasa Tenggara')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Mendapatkan URL Web App
 */
function getScriptUrl() {
  return ScriptApp.getService().getUrl();
}

/**
 * Mendapatkan atau membuat sheet 'Data_SPPD'
 */
function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    // Setup Header
    var headers = [
      'ID', 'Tanggal Input', 'Nomor SPPD', 'Pejabat Pemberi Perintah',
      'Nama Pegawai', 'NIP', 'Pangkat/Golongan', 'Jabatan',
      'Tingkat Biaya', 'Maksud Perjalanan', 'Tempat Berangkat',
      'Tempat Tujuan', 'Tanggal Berangkat', 'Tanggal Kembali', 'Pengikut',
      'Status Persetujuan'
    ];
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  } else {
    // Cek apakah kolom Status Persetujuan sudah ada
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    if (headers.indexOf('Status Persetujuan') === -1) {
      sheet.getRange(1, headers.length + 1).setValue('Status Persetujuan').setFontWeight("bold");
    }
  }
  return sheet;
}

/**
 * Menyimpan data SPPD baru
 */
function saveSppd(data) {
  try {
    var sheet = getSheet();
    var timestamp = new Date();
    // Generate simple ID based on timestamp
    var id = 'SPPD-' + timestamp.getTime();

    var rowData = [
      id,
      timestamp,
      data.no_sppd,
      data.pejabat_perintah,
      data.nama_pegawai,
      data.nip,
      data.pangkat_gol,
      data.jabatan,
      data.tingkat_biaya,
      data.maksud,
      data.tempat_berangkat,
      data.tempat_tujuan,
      data.tanggal_berangkat,
      data.tanggal_kembali,
      data.pengikut,
      'Menunggu Persetujuan'
    ];

    sheet.appendRow(rowData);
    return { success: true, message: "Data SPPD berhasil disimpan!", id: id };
  } catch (error) {
    return { success: false, message: error.toString() };
  }
}

/**
 * Mendapatkan daftar seluruh SPPD untuk ditampilkan di tabel
 */
function getSppdList() {
  var sheet = getSheet();
  var data = sheet.getDataRange().getValues();

  if (data.length <= 1) return []; // Hanya header atau kosong

  var headers = data[0];
  var result = [];

  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j];
    }
    // Format tanggal jika diperlukan
    if (obj['Tanggal Berangkat'] instanceof Date) {
      obj['Tanggal Berangkat'] = Utilities.formatDate(obj['Tanggal Berangkat'], Session.getScriptTimeZone(), "dd/MM/yyyy");
    }
    if (obj['Tanggal Kembali'] instanceof Date) {
      obj['Tanggal Kembali'] = Utilities.formatDate(obj['Tanggal Kembali'], Session.getScriptTimeZone(), "dd/MM/yyyy");
    }
    // Jika data lama tidak memiliki status, beri default
    if (!obj['Status Persetujuan']) {
      obj['Status Persetujuan'] = 'Menunggu Persetujuan';
    }
    result.push(obj);
  }

  // Return dari yang terbaru (reverse)
  return result.reverse();
}

/**
 * Mengupdate status persetujuan SPPD berdasarkan ID
 */
function updateSppdStatus(id, status) {
  try {
    var sheet = getSheet();
    var data = sheet.getDataRange().getValues();
    var headers = data[0];
    var statusColIndex = headers.indexOf('Status Persetujuan') + 1; // +1 untuk sheet index

    // Jika tidak ada kolom status, harusnya sudah dihandle di getSheet(), tapi jaga-jaga
    if (statusColIndex === 0) {
       statusColIndex = headers.length + 1;
       sheet.getRange(1, statusColIndex).setValue('Status Persetujuan').setFontWeight("bold");
    }

    for (var i = 1; i < data.length; i++) {
      if (data[i][0] === id) {
        sheet.getRange(i + 1, statusColIndex).setValue(status);
        return { success: true, message: "Status berhasil diupdate!" };
      }
    }
    return { success: false, message: "ID SPPD tidak ditemukan." };
  } catch (error) {
    return { success: false, message: error.toString() };
  }
}

/**
 * Mendapatkan data SPPD berdasarkan ID untuk keperluan cetak
 */
function getSppdById(id) {
  var sheet = getSheet();
  var data = sheet.getDataRange().getValues();
  var headers = data[0];

  for (var i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      var obj = {};
      for (var j = 0; j < headers.length; j++) {
        var value = data[i][j];
        if (value instanceof Date) {
           value = Utilities.formatDate(value, Session.getScriptTimeZone(), "dd-MM-yyyy");
        }
        obj[headers[j]] = value;
      }
      return obj;
    }
  }
  return null;
}
