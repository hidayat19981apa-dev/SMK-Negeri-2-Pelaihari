import React, { useState, useMemo } from 'react';
import { Mail, Send, Search, Plus, FileSpreadsheet, FileText, File as FileWord, Trash2 } from 'lucide-react';
import { SuratMasuk, SuratKeluar, TabType } from './types';
import { useLocalStorage } from './utils/storage';
import { exportToExcel, exportToPDF, exportToWord } from './utils/exportUtils';
import { Modal } from './components/Modal';
import { SuratMasukForm, SuratKeluarForm } from './components/Forms';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('MASUK');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Persistent Storage Hooks
  const [dataMasuk, setDataMasuk] = useLocalStorage<SuratMasuk[]>('smk_surat_masuk', []);
  const [dataKeluar, setDataKeluar] = useLocalStorage<SuratKeluar[]>('smk_surat_keluar', []);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handlers for adding data
  const handleAddSuratMasuk = (data: Omit<SuratMasuk, 'id' | 'createdAt'>) => {
    const newData: SuratMasuk = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setDataMasuk(prev => [newData, ...prev]);
    setIsModalOpen(false);
  };

  const handleAddSuratKeluar = (data: Omit<SuratKeluar, 'id' | 'createdAt'>) => {
    const newData: SuratKeluar = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setDataKeluar(prev => [newData, ...prev]);
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      if (activeTab === 'MASUK') {
        setDataMasuk(prev => prev.filter(item => item.id !== id));
      } else {
        setDataKeluar(prev => prev.filter(item => item.id !== id));
      }
    }
  };

  // Filtering Logic
  const filteredMasuk = useMemo(() => {
    return dataMasuk.filter(s => 
      s.noSurat.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.perihal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.noAgenda.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [dataMasuk, searchQuery]);

  const filteredKeluar = useMemo(() => {
    return dataKeluar.filter(s => 
      s.noSurat.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.perihal.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [dataKeluar, searchQuery]);

  // Export Logic Wrapper
  const handleExport = async (format: 'excel' | 'pdf' | 'word') => {
    const type = activeTab;
    
    if (type === 'MASUK') {
      const exportData = filteredMasuk.map(item => ({
        'No. Agenda': item.noAgenda,
        'Tgl Terima': item.tanggalTerima,
        'Nomor Surat': item.noSurat,
        'Tgl Surat': item.tanggalSurat,
        'Pengirim': item.pengirim,
        'Perihal': item.perihal,
        'Disposisi': item.disposisi
      }));
      const headers = Object.keys(exportData[0] || {});
      
      if (exportData.length === 0) return alert('Tidak ada data untuk diekspor');

      if (format === 'excel') exportToExcel(exportData, type);
      if (format === 'pdf') exportToPDF(exportData, type, headers);
      if (format === 'word') await exportToWord(exportData, type, headers);
    } else {
      const exportData = filteredKeluar.map(item => ({
        'Nomor Surat': item.noSurat,
        'Tgl Keluar': item.tanggalKeluar,
        'Pelaksanaan': item.pelaksanaan,
        'Pelaksana Tugas': item.pelaksanaTugas,
        'Perihal': item.perihal
      }));
      const headers = Object.keys(exportData[0] || {});

      if (exportData.length === 0) return alert('Tidak ada data untuk diekspor');

      if (format === 'excel') exportToExcel(exportData, type);
      if (format === 'pdf') exportToPDF(exportData, type, headers);
      if (format === 'word') await exportToWord(exportData, type, headers);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header/Nav */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">TU</div>
                <span className="font-bold text-xl tracking-tight text-slate-800 hidden sm:block">Sistem Persuratan SMK</span>
              </div>
            </div>
            {/* Tabs */}
            <div className="flex space-x-1 sm:space-x-4">
              <button
                onClick={() => setActiveTab('MASUK')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'MASUK' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Mail className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Surat Masuk</span>
                <span className="sm:hidden">Masuk</span>
              </button>
              <button
                onClick={() => setActiveTab('KELUAR')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'KELUAR' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Send className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Surat Keluar</span>
                <span className="sm:hidden">Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Cari berdasarkan nomor atau perihal..."
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex w-full sm:w-auto space-x-2">
            <div className="flex bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
               <button onClick={() => handleExport('excel')} title="Export Excel" className="px-3 py-2 hover:bg-slate-50 text-emerald-600 border-r border-slate-200 transition-colors">
                 <FileSpreadsheet className="w-5 h-5" />
               </button>
               <button onClick={() => handleExport('pdf')} title="Export PDF" className="px-3 py-2 hover:bg-slate-50 text-rose-600 border-r border-slate-200 transition-colors">
                 <FileText className="w-5 h-5" />
               </button>
               <button onClick={() => handleExport('word')} title="Export Word" className="px-3 py-2 hover:bg-slate-50 text-blue-600 transition-colors">
                 <FileWord className="w-5 h-5" />
               </button>
            </div>
            
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex-1 sm:flex-none flex items-center justify-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-sm transition-all"
            >
              <Plus className="w-5 h-5 mr-1" />
              <span>Tambah Data</span>
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                {activeTab === 'MASUK' ? (
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">No. Agenda</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">No. Surat & Tgl</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Pengirim</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Perihal</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Disposisi</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                ) : (
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Nomor Surat</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Tanggal Keluar</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Pelaksanaan</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Pelaksana Tugas</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Perihal</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                )}
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {activeTab === 'MASUK' && filteredMasuk.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.noAgenda}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      <div className="font-medium text-slate-900">{item.noSurat}</div>
                      <div className="text-xs text-slate-400">Tgl: {item.tanggalSurat}</div>
                      <div className="text-xs text-slate-400">Diterima: {item.tanggalTerima}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-700">{item.pengirim}</td>
                    <td className="px-6 py-4 text-sm text-slate-700 max-w-xs truncate" title={item.perihal}>{item.perihal}</td>
                    <td className="px-6 py-4 text-sm text-slate-700">{item.disposisi || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {activeTab === 'KELUAR' && filteredKeluar.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.noSurat}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{item.tanggalKeluar}</td>
                    <td className="px-6 py-4 text-sm text-slate-700">{item.pelaksanaan}</td>
                    <td className="px-6 py-4 text-sm text-slate-700">{item.pelaksanaTugas}</td>
                    <td className="px-6 py-4 text-sm text-slate-700 max-w-xs truncate" title={item.perihal}>{item.perihal}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {((activeTab === 'MASUK' && filteredMasuk.length === 0) || (activeTab === 'KELUAR' && filteredKeluar.length === 0)) && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                      <div className="flex flex-col items-center justify-center">
                        <Mail className="w-12 h-12 text-slate-300 mb-3" />
                        <p className="text-base font-medium text-slate-600">Tidak ada data ditemukan</p>
                        <p className="text-sm">Mulai dengan menambahkan data surat baru.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modals */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={activeTab === 'MASUK' ? 'Tambah Data Surat Masuk' : 'Pengambilan Nomor Surat Keluar'}
      >
        {activeTab === 'MASUK' ? (
          <SuratMasukForm onSubmit={handleAddSuratMasuk} onCancel={() => setIsModalOpen(false)} />
        ) : (
          <SuratKeluarForm onSubmit={handleAddSuratKeluar} onCancel={() => setIsModalOpen(false)} />
        )}
      </Modal>

    </div>
  );
};

export default App;
