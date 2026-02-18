import { createRental } from "@/actions/createRental";

export default function Add() {
  // const handleSubmit = async (formData: FormData) => {
  //   const data = Object.fromEntries(formData.entries());

  //   await createRental(data);
  // }

  return (
    <div className="flex flex-col h-[calc(100vh-5.75rem)] w-full text-slate-100">
      {/* Header */}
      <header className="p-4 border-b border-slate-800 backdrop-blur-md bg-slate-900/60 sticky top-0 z-10">
        <h1 className="text-lg font-semibold">Nuevo Alquiler</h1>
        <p className="text-xs text-slate-400">
          Completa la información del cliente
        </p>
      </header>

      {/* Form */}
      <form
        className="flex-1 overflow-y-auto p-4 space-y-5 pb-28"
        action={createRental}
      >
        {/* ID */}
        <div className="space-y-1">
          <label className="text-xs text-slate-400">ID</label>
          <input
            type="text"
            placeholder="Ej: 004692"
            name="id"
            className="w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Nombre y Apellido */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-slate-400">Nombre</label>
            <input
              type="text"
              name="name"
              className="w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-400">Apellido</label>
            <input
              type="text"
              name="lastname"
              className="w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Categoría */}
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Categoría</label>
          <select
            name="category"
            className="w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
          >
            <option>Silla</option>
            <option>Cama</option>
            <option>Muletas</option>
          </select>
        </div>

        {/* Subcategoría */}
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Subcategoría</label>
          <select
            name="subcategory"
            className="w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
          >
            <option>Motorizada</option>
            <option>Manual</option>
          </select>
        </div>

        {/* Fecha de vencimiento */}
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Fecha de vencimiento</label>
          <input
            type="date"
            name="expiration"
            className="w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Contactos */}
        <div className="space-y-3">
          <label className="text-xs text-slate-400">Contactos</label>

          <input
            type="tel"
            placeholder="Teléfono principal"
            name="contact1"
            className="w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
          />

          <input
            type="tel"
            placeholder="Teléfono secundario"
            name="contact2"
            className="w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Imagen */}
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Imagen</label>
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-lg p-6 bg-slate-900/50 cursor-pointer hover:border-sky-500 transition">
            <span className="text-xs text-slate-400">
              Toca para añadir imagen
            </span>
            <input type="file" accept="image/*" className="hidden" />
          </label>
        </div>

        {/* Nota */}
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Nota</label>
          <textarea
            rows={3}
            placeholder="Información adicional..."
            name="note"
            className="w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm resize-none focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Botón fijo inferior */}
        <div className="p-4 border-t border-slate-800">
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 transition font-medium text-sm shadow-lg shadow-sky-900/30"
          >
            Guardar Alquiler
          </button>
        </div>
      </form>
    </div>
  );
}
