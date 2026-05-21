import { useEffect, useState } from 'react'
import * as XLSX from 'xlsx'
import { saveAs } from 'file-saver'
import logo from './assets/logo-spika.png'
import { supabase } from './supabase/supabase'

export default function App() {

  const [formData, setFormData] = useState({
    nama: '',
    nisn: '',
    asal_sekolah: '',
    whatsapp: '',
    jalur: ''
  })

  const [pendaftar, setPendaftar] = useState([])
const [login, setLogin] = useState(false)

const [username, setUsername] = useState('')
const [password, setPassword] = useState('')
  // SIMPAN DATA
  const handleLogin = () => {

  if (
    username === 'admin' &&
    password === 'admin123'
  ) {
    setLogin(true)
  } else {
    alert('Username atau password salah')
  }
}
  const simpanData = async () => {

    const { error } = await supabase
      .from('pendaftar')
      .insert([formData])

    if (error) {
      alert('Gagal menyimpan data')
      console.log(error)
    } else {

      alert('Pendaftaran berhasil')

      setFormData({
        nama: '',
        nisn: '',
        asal_sekolah: '',
        whatsapp: '',
        jalur: ''
      })

      ambilData()
    }
  }

  // AMBIL DATA
  const ambilData = async () => {

    const { data, error } = await supabase
      .from('pendaftar')
      .select('*')
      .order('id', { ascending: false })

    if (!error) {
      setPendaftar(data)
    }
  }
const hapusData = async (id) => {

  const konfirmasi = confirm(
    'Yakin ingin menghapus data ini?'
  )

  if (!konfirmasi) return

  const { error } = await supabase
    .from('pendaftar')
    .delete()
    .eq('id', id)

  if (error) {
    alert('Gagal menghapus data')
    console.log(error)
  } else {
    alert('Data berhasil dihapus')
    ambilData()
  }
}
const exportExcel = () => {

  const worksheet = XLSX.utils.json_to_sheet(
    pendaftar
  )

  const workbook = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    'Pendaftar'
  )

  const excelBuffer = XLSX.write(
    workbook,
    {
      bookType: 'xlsx',
      type: 'array'
    }
  )

  const data = new Blob(
    [excelBuffer],
    {
      type:
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    }
  )

  saveAs(
    data,
    'Data-Pendaftar-SPMB.xlsx'
  )
}  
useEffect(() => {
    ambilData()
  }, [])
if (!login) {
  return (

    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">

        <div className="flex justify-center mb-6">

          <img
            src={logo}
            alt="logo"
            className="w-24 h-24 object-contain"
          />

        </div>

        <h1 className="text-3xl font-black text-center text-slate-800">
          Login Admin
        </h1>

        <p className="text-center text-slate-500 mt-3">
          SPMB SMP Negeri 1 Kangkung
        </p>

        <div className="grid gap-5 mt-10">

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            className="border border-slate-300 rounded-2xl px-5 py-4"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="border border-slate-300 rounded-2xl px-5 py-4"
          />

          <button
            onClick={handleLogin}
            className="bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-2xl font-bold"
          >
            Login
          </button>

        </div>

      </div>

    </div>

  )
}
  return (
  
    <div className="min-h-screen bg-slate-100">

      {/* HEADER */}
      <header className="bg-gradient-to-r from-blue-700 to-cyan-500 text-white p-6 shadow-xl">

        <div className="max-w-7xl mx-auto flex items-center gap-5">

          <div className="w-20 h-20 bg-white rounded-2xl p-2 overflow-hidden">
            <img
              src={logo}
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div>
            <h1 className="text-3xl font-black">
              SPMB SMP Negeri 1 Kangkung
            </h1>

            <p className="text-white/80 mt-2">
              Sistem Penerimaan Murid Baru 2026/2027
            </p>
            <button
  onClick={() => setLogin(false)}
  className="mt-4 bg-white text-blue-700 px-5 py-2 rounded-2xl font-bold"
>
  Logout
</button>
          </div>

        </div>

      </header>

      {/* CONTENT */}
      <main className="max-w-7xl mx-auto p-10 grid lg:grid-cols-2 gap-10">

        {/* FORM */}
        <div className="bg-white rounded-3xl shadow-2xl p-10">

          <h2 className="text-4xl font-black text-slate-800">
            Form Pendaftaran
          </h2>

          <div className="grid gap-5 mt-10">

            <input
              type="text"
              placeholder="Nama Lengkap"
              value={formData.nama}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nama: e.target.value
                })
              }
              className="w-full border border-slate-300 rounded-2xl px-5 py-4"
            />

            <input
              type="text"
              placeholder="NISN"
              value={formData.nisn}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nisn: e.target.value
                })
              }
              className="w-full border border-slate-300 rounded-2xl px-5 py-4"
            />

            <input
              type="text"
              placeholder="Asal Sekolah"
              value={formData.asal_sekolah}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  asal_sekolah: e.target.value
                })
              }
              className="w-full border border-slate-300 rounded-2xl px-5 py-4"
            />

            <input
              type="text"
              placeholder="Nomor WhatsApp"
              value={formData.whatsapp}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  whatsapp: e.target.value
                })
              }
              className="w-full border border-slate-300 rounded-2xl px-5 py-4"
            />

            <select
              value={formData.jalur}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  jalur: e.target.value
                })
              }
              className="w-full border border-slate-300 rounded-2xl px-5 py-4"
            >
              <option value="">Pilih Jalur</option>
              <option>Zonasi</option>
              <option>Prestasi</option>
              <option>Afirmasi</option>
            </select>

            <button
              onClick={simpanData}
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-2xl font-bold transition"
            >
              Simpan Pendaftaran
            </button>

          </div>

        </div>

        {/* DATA PENDAFTAR */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 overflow-auto">

          <div className="flex items-center justify-between">

  <h2 className="text-3xl font-black text-slate-800">
    Data Pendaftar
  </h2>

  <div className="flex gap-3 items-center">

    <button
      onClick={exportExcel}
      className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-2xl font-bold"
    >
      Export Excel
    </button>

    <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-2xl font-bold">
      {pendaftar.length} Pendaftar
    </div>

  </div>

</div>

          <div className="mt-8 overflow-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b">

                  <th className="text-left py-3">Nama</th>
                  <th className="text-left py-3">NISN</th>
                  <th className="text-left py-3">Jalur</th>
<th className="text-left py-3">
  Aksi
</th>
                </tr>
              </thead>

              <tbody>

                {pendaftar.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b hover:bg-slate-50"
                  >

                    <td className="py-4">
                      {item.nama}
                    </td>

                    <td className="py-4">
                      {item.nisn}
                    </td>

                    <td className="py-4">
                      {item.jalur}
                    </td>
<td className="py-4">

  <button
    onClick={() => hapusData(item.id)}
    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
  >
    Hapus
  </button>

</td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </div>
  )
}