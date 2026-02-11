import React, { useState } from 'react';
import { SuratMasuk, SuratKeluar } from '../types';

// --- Surat Masuk Form ---
interface SuratMasukFormProps {
  onSubmit: (data: Omit<SuratMasuk, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

export const SuratMasukForm: React.FC<SuratMasukFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    noAgenda: '',
    tanggalTerima: '',
    noSurat: '',
    tanggalSurat: '',
    pengirim: '',
    perihal: '',
    disposisi: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">No. Agenda</label>
          <input required type="text" name="noAgenda" value={formData.noAgenda} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Contoh: 001/SM/2023" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Terima</label>
          <input required type="date" name="tanggalTerima" value={formData.tanggalTerima} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Surat Masuk</label>
          <input required type="text" name="noSurat" value={formData.noSurat} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Nomor dari pengirim" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Surat</label>
          <input required type="date" name="tanggalSurat" value={formData.tanggalSurat} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Pengirim</label>
          <input required type="text" name="pengirim" value={formData.pengirim} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Instansi / Nama Pengirim" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Perihal</label>
          <textarea required name="perihal" value={formData.perihal} onChange={handleChange} rows={2} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Isi ringkas surat..." />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Disposisi</label>
          <input type="text" name="disposisi" value={formData.disposisi} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Diteruskan kepada..." />
        </div>
      </div>
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100 mt-6">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">Batal</button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">Simpan Data</button>
      </div>
    </form>
  );
};

// --- Surat Keluar Form ---
interface SuratKeluarFormProps {
  onSubmit: (data: Omit<SuratKeluar, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

export const SuratKeluarForm: React.FC<SuratKeluarFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    noSurat: '',
    tanggalKeluar: '',
    pelaksanaan: '',
    pelaksanaTugas: '',
    perihal: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Surat</label>
          <input required type="text" name="noSurat" value={formData.noSurat} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Pengambilan nomor surat..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Keluar</label>
          <input required type="date" name="tanggalKeluar" value={formData.tanggalKeluar} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Pelaksanaan (Waktu/Tempat)</label>
          <input required type="text" name="pelaksanaan" value={formData.pelaksanaan} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Detail pelaksanaan..." />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Yang Melaksanakan Tugas</label>
          <input required type="text" name="pelaksanaTugas" value={formData.pelaksanaTugas} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Nama / Jabatan" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Perihal</label>
          <textarea required name="perihal" value={formData.perihal} onChange={handleChange} rows={2} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Tujuan / Isi ringkas..." />
        </div>
      </div>
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100 mt-6">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">Batal</button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">Simpan Data</button>
      </div>
    </form>
  );
};
