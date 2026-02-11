export interface BaseSurat {
  id: string;
  perihal: string;
  createdAt: number;
}

export interface SuratMasuk extends BaseSurat {
  noAgenda: string;
  tanggalTerima: string;
  tanggalSurat: string;
  noSurat: string;
  pengirim: string;
  disposisi: string;
}

export interface SuratKeluar extends BaseSurat {
  noSurat: string;
  tanggalKeluar: string;
  pelaksanaan: string;
  pelaksanaTugas: string;
}

export type TabType = 'MASUK' | 'KELUAR';
