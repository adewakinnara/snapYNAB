import { describe, expect, it } from 'vitest';
import { detectBank, parseStatementText } from '.';

describe('bank parser registry', () => {
  it('detects DBS digibank statements', () => {
    const parser = detectBank('digibank by DBS Transaction History');
    expect(parser?.bank).toBe('DBS');
  });

  it('detects UOB TMRW statements', () => {
    const parser = detectBank('TMRW Account Statement United Overseas Bank');
    expect(parser?.bank).toBe('UOB');
  });

  it('parses debit and credit columns into the standard transaction format', () => {
    const result = parseStatementText(`
      BCA Mutasi Rekening
      01/07/2026 Salary - 15000000 15000000
      02/07/2026 Shopee 350000 - 14650000
    `);

    expect(result.bank).toBe('BCA');
    expect(result.transactions).toEqual([
      expect.objectContaining({ date: '01/07/2026', description: 'Salary', incoming: 15000000, outgoing: null }),
      expect.objectContaining({ date: '02/07/2026', description: 'Shopee', incoming: null, outgoing: 350000 })
    ]);
  });

  it('parses DBS card statement OCR layout with short dates and CR suffix', () => {
    const result = parseStatementText(`
      TANGGAL TRANSAKSI TANGGAL PENAGIHAN URAIAN TRANSAKSI ANDA JUMLAH
      Transaction Date Posting Date Your Transaction Details Amount
      07/02 07/02 digibank Payment Rp. 2,279, 724CR
      07/02 07/03 BYD HARMONI BEKAST BEKAST ID Rp. 30,000,000
      07/02 07/03 SHOBEE JAKSEL ID Rp. 130,731
      07/17 07/17 ANTHROPIC* CLAUDE SUB ANTHROPIC.COM CA Rp. 376,516
      07/17/26 20.00 USD US @18,525.80
      07/16 07/20 SHOPEE JAKSEL ID Rp. 243,500
      07/18 07/20 SHOPEE JAKSEL ID Rp. 141,251
      PT. BANK DBS INDONESIA
    `);

    expect(result.bank).toBe('DBS');
    expect(result.transactions).toHaveLength(6);
    expect(result.transactions[0]).toEqual(
      expect.objectContaining({ date: '02/07/2026', description: 'digibank Payment', incoming: 2279724, outgoing: null })
    );
    expect(result.transactions[1]).toEqual(
      expect.objectContaining({ date: '02/07/2026', description: 'BYD HARMONI BEKAST BEKAST ID', incoming: null, outgoing: 30000000 })
    );
  });

  it('detects SeaBank statements', () => {
    const parser = detectBank('SeaBank Mutasi Transaksi');
    expect(parser?.bank).toBe('SeaBank');
  });

  it('parses SeaBank app transaction-history OCR layout (description/type+amount/date blocks)', () => {
    const result = parseStatementText(`
      SeaBank
      (5) Adjustment +Rp 5
      07 Jul 2026, 03:31
      Aldimeola Dewakinnara.A.P
      2) Transfer Rp 172.200
      05 Jul 2026, 23:44
      SpayLater
      Payment -Rp 990.040
      05 Jul 2026, 23:19
    `);

    expect(result.bank).toBe('SeaBank');
    expect(result.transactions).toEqual([
      expect.objectContaining({ date: '07/07/2026', description: 'SeaBank', incoming: 5, outgoing: null }),
      expect.objectContaining({ date: '05/07/2026', description: 'Aldimeola Dewakinnara.A.P', incoming: null, outgoing: 172200 }),
      expect.objectContaining({ date: '05/07/2026', description: 'SpayLater', incoming: null, outgoing: 990040 })
    ]);
    expect(result.issues).toHaveLength(1);
    expect(result.issues[0].message).toMatch(/assumed outgoing/);
  });

  it('parses UOB TMRW card statement OCR layout (transaction date + posting date + description + amount)', () => {
    const result = parseStatementText(`
      Tanggal Tanggal Rincian Transaksi Anda Jumlah
      Transaksi Pembukuan (Rp)
      19-06-2026 22-06-2026 GOPAYID DKI JAKARTA ID 68.500
      05-07-2026 06-07-2026 PEMBAYARAN TAGIHAN CC 3.331.768 CR
    `);

    expect(result.bank).toBe('UOB');
    expect(result.transactions).toEqual([
      expect.objectContaining({ date: '19/06/2026', description: 'GOPAYID DKI JAKARTA ID', incoming: null, outgoing: 68500 }),
      expect.objectContaining({ date: '05/07/2026', description: 'PEMBAYARAN TAGIHAN CC', incoming: 3331768, outgoing: null })
    ]);
  });

  it('does not misdetect UOB statements as BNI when a merchant name happens to contain "BNI"', () => {
    const parser = detectBank(`
      Rincian Transaksi Anda
      18-07-2026 20-07-2026 QRIS-TOMORO BNI SPBU LENTENGA ID 76.000
      TOTAL TAGIHAN BULAN INI 3.674.823
    `);

    expect(parser?.bank).toBe('UOB');
  });
});
