import { useEffect, useState } from 'react'
import { useForm, type SubmitHandler , type SubmitErrorHandler} from 'react-hook-form'
import {toast} from "sonner"
import Modal from "./Modal"
import {SearchIcon, UploadIcon, DownloadIcon,
  PencilIcon,
  ListIcon,
  PlusIcon,
  BarcodeIcon,
  CameraIcon} from "./Icons"
import { type Product } from './lib/tipos'
import {get_productos, nuevo_producto} from './lib/db'
  
type ModalName = 'nuevo' | 'lista' | null

const inputClass =
  'w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-pink-400 focus:ring-4 focus:ring-pink-100'

const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-pink-700'



export default function App() {
  const [modal, setModal] = useState<ModalName>(null)
  const [datos, setData] = useState<Product[]>([])

  useEffect(() => {
    const load_data = async ()=>{
      const productos = await get_productos()
      setData(productos)
    }

    load_data()
    
  },[])
  const {register, handleSubmit, reset} = useForm<Product>({
    defaultValues:{
      nombre:"",
      bar_code:"",
      presio:0.0
    }
  })

  const on_click_new_product: SubmitHandler<Product> = async (data) => {
    const id = await nuevo_producto(data)
    console.log(id)
    if(typeof (id) == "object" && Object.hasOwn(id,"bar_code")){
      toast.success("Producto añadido correctamente");
      const productos = await get_productos()
      setData(productos)
    }else{
      const error = id as Error
      toast.error(`No se pudo agregar al producto: ${error.message}`);
      reset()
    }
  }
  const on_error_new_product:SubmitErrorHandler<Product> = (fieldErrors) => {
    console.log(fieldErrors)
    type fielErrorType = keyof typeof fieldErrors;
    
      for(const fieldName in fieldErrors){
        
          toast.error(`Error en ${fieldName}: ${fieldErrors[(fieldName as fielErrorType)]?.message}`)

      }
    
  }
  return (
    <div className="min-h-dvh bg-pink-50 text-slate-800">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col">
        <header className="bg-gradient-to-br from-pink-500 to-rose-600 px-5 pb-16 pt-8 text-white">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-white/20">
              <BarcodeIcon className="size-6" />
            </span>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">Dona&apos;s Store</h1>
              <p className="text-xs text-pink-100">Consulta y registro de productos</p>
            </div>
          </div>
        </header>

        <main className="-mt-10 flex-1 space-y-4 px-4 pb-10">
          <section className="rounded-3xl bg-white p-5 shadow-lg shadow-pink-900/10">
            <h2 className="text-sm font-bold text-slate-800">Buscar producto</h2>
            <p className="mt-0.5 text-xs text-slate-500">Escribe el nombre o el código de barras</p>

            <form className="mt-4 space-y-3">
              <div className="relative">
                <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-pink-400" />
                <input
                  type="search"
                  name="busqueda"
                  placeholder="Ej. Leche entera o 7501055300017"
                  className={`${inputClass} pl-11`}
                />
              </div>

              <div className="grid grid-cols-[1fr_auto] gap-2">
                <button
                  type="submit"
                  className="rounded-xl bg-pink-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-pink-600/30 transition hover:bg-pink-700 active:scale-[0.99]"
                >
                  Buscar
                </button>
                <button
                  type="button"
                  aria-label="Escanear código de barras"
                  className="grid size-12 place-items-center rounded-xl border border-pink-200 bg-pink-50 text-pink-600 transition hover:bg-pink-100 active:scale-95"
                >
                  <CameraIcon className="size-5" />
                </button>
              </div>
            </form>
          </section>

          <section className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setModal('nuevo')}
              className="flex flex-col items-start gap-2 rounded-2xl bg-white p-4 text-left shadow-sm shadow-pink-900/5 ring-1 ring-pink-100 transition hover:ring-pink-300 active:scale-[0.99]"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-pink-100 text-pink-600">
                <PlusIcon className="size-5" />
              </span>
              <span className="text-sm font-semibold text-slate-800">Nuevo producto</span>
              <span className="text-[11px] leading-tight text-slate-500">Registrar nombre, código y precio</span>
            </button>

            <button
              type="button"
              onClick={() => setModal('lista')}
              className="flex flex-col items-start gap-2 rounded-2xl bg-white p-4 text-left shadow-sm shadow-pink-900/5 ring-1 ring-pink-100 transition hover:ring-pink-300 active:scale-[0.99]"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-pink-100 text-pink-600">
                <ListIcon className="size-5" />
              </span>
              <span className="text-sm font-semibold text-slate-800">Productos</span>
              <span className="text-[11px] leading-tight text-slate-500">Consultar, editar y respaldar</span>
            </button>
          </section>

          <section className="rounded-3xl border border-dashed border-pink-300 bg-white/60 p-6 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-pink-100 text-pink-500">
              <SearchIcon className="size-6" />
            </span>
            <p className="mt-3 text-sm font-semibold text-slate-700">Aún no hay resultados</p>
            <p className="mt-1 text-xs text-slate-500">
              Busca un producto o escanea su código para ver el precio aquí.
            </p>
          </section>
        </main>

        <footer className="pb-6 text-center text-[11px] text-pink-400">Escáner de precios · PWA</footer>
      </div>

      {modal === 'nuevo' ? (
        <Modal
          title="Nuevo producto"
          subtitle="Completa los datos del producto"
          onClose={() => setModal(null)}
        >
          <form onSubmit={handleSubmit(on_click_new_product,on_error_new_product)} className="space-y-4">
            <div>
              <label htmlFor="nuevo-nombre" className={labelClass}>
                Nombre
              </label>
              <input id="nuevo-nombre" {...register("nombre",{required:"El nombre del producto es requerido"})} placeholder="Ej. Leche entera 1 L" className={inputClass} />
            </div>

            <div>
              <label htmlFor="nuevo-codigo" className={labelClass}>
                Código de barras
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <input
                  id="nuevo-codigo"
                  {...register("bar_code",{required:"El codigo de barras es requerido"})}
                  inputMode="numeric"
                  placeholder="7501055300017"
                  className={inputClass}
                />
                <button
                  type="button"
                  aria-label="Escanear código de barras"
                  className="grid size-12 place-items-center rounded-xl border border-pink-200 bg-pink-50 text-pink-600 transition hover:bg-pink-100 active:scale-95"
                >
                  <CameraIcon className="size-5" />
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="nuevo-precio" className={labelClass}>
                Precio
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-pink-400">
                  $
                </span>
                <input
                  id="nuevo-precio"
                  {...register("presio",{required:"El presio es requerido"})}
                  inputMode="decimal"
                  type='number'
                  step={0.01}
                  min={0}
                  placeholder="0.00"
                  className={`${inputClass} pl-8`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-pink-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-pink-600/30 transition hover:bg-pink-700 active:scale-[0.99]"
            >
              Guardar producto
            </button>
          </form>
        </Modal>
      ) : null}

      {modal === 'lista' ? (
        <Modal
          title="Productos registrados"
          subtitle="Consulta y edita tu catálogo"
          onClose={() => setModal(null)}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-xl border border-pink-200 bg-pink-50 px-3 py-2.5 text-xs font-semibold text-pink-700 transition hover:bg-pink-100 active:scale-[0.99]"
              >
                <DownloadIcon className="size-4" />
                Respaldar
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-xl border border-pink-200 bg-pink-50 px-3 py-2.5 text-xs font-semibold text-pink-700 transition hover:bg-pink-100 active:scale-[0.99]"
              >
                <UploadIcon className="size-4" />
                Importar
              </button>
            </div>

            {(datos.length >0) && (<ul className="divide-y divide-pink-100 overflow-hidden rounded-2xl ring-1 ring-pink-100">
              
                {datos.map(dato => { return (<li key={dato.bar_code} className="flex items-center gap-3 bg-white px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">{dato.nombre}</p>
                      <p className="text-[11px] text-slate-500">{dato.bar_code}</p>
                    </div>
                    <span className="text-sm font-bold text-pink-600">${dato.presio}</span>
                    <button
                      type="button"
                      aria-label="Editar producto"
                      className="grid size-8 place-items-center rounded-lg bg-pink-50 text-pink-600 transition hover:bg-pink-100 active:scale-95"
                    >
                      <PencilIcon className="size-4" />
                    </button>
                  </li>)
                  }
                )}
            </ul>)}

            <p className="text-center text-[11px] text-slate-400">Vista de ejemplo del catálogo</p>
          </div>
        </Modal>
      ) : null}
    </div>
  )
}
